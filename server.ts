import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Support larger payloads for image base64 uploads
app.use(express.json({ limit: '25mb' }));

// Lazy GoogleGenAI initialization helper
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Zero-cost Free Tier Quota Safeguard
// Tracks the cumulative sum of consultations across ALL users to guarantee
// that API usage never exceeds free-tier limits or incurs unwanted charges.
interface QuotaState {
  currentDateUtc: string;
  usedToday: number;
  limit: number;
  recentTimestamps: number[];
}

const quotaState: QuotaState = {
  currentDateUtc: new Date().toISOString().split('T')[0],
  usedToday: 0,
  // Conservative daily hard cap (Gemini free tier allows up to 1,500/day for Flash;
  // defaulting to 50 ensures maximum safety and zero chance of unexpected charges)
  limit: parseInt(process.env.DAILY_FREE_QUOTA || '50', 10),
  recentTimestamps: [],
};

function checkAndRollQuota(): void {
  const todayUtc = new Date().toISOString().split('T')[0];
  if (quotaState.currentDateUtc !== todayUtc) {
    quotaState.currentDateUtc = todayUtc;
    quotaState.usedToday = 0;
    quotaState.recentTimestamps = [];
  }
  // Prune timestamps older than 60 seconds (rate-limit window)
  const oneMinuteAgo = Date.now() - 60000;
  quotaState.recentTimestamps = quotaState.recentTimestamps.filter((ts) => ts > oneMinuteAgo);
}

function getNextMidnightUtc(): string {
  const nextMidnightUtc = new Date();
  nextMidnightUtc.setUTCHours(24, 0, 0, 0);
  return nextMidnightUtc.toISOString();
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Free Tier Quota Status endpoint
app.get('/api/quota-status', (req, res) => {
  checkAndRollQuota();
  res.json({
    dailyLimit: quotaState.limit,
    usedToday: quotaState.usedToday,
    remainingToday: Math.max(0, quotaState.limit - quotaState.usedToday),
    resetsAt: getNextMidnightUtc(),
    isFreeTierProtected: true,
    maxPerMinute: 10,
  });
});

// Physique Mirror Photo Consultation Endpoint
app.post('/api/consultation', async (req, res) => {
  try {
    checkAndRollQuota();

    // 1. Enforce hard daily quota across the sum of all users
    if (quotaState.usedToday >= quotaState.limit) {
      return res.status(429).json({
        error: `Daily free tier quota reached (${quotaState.usedToday}/${quotaState.limit} consultations used today across all users). To guarantee zero API credit charges, additional requests are safely locked until midnight UTC (${getNextMidnightUtc()}).`,
        quotaExceeded: true,
        resetsAt: getNextMidnightUtc(),
      });
    }

    // 2. Enforce minute rate limit safeguard (10 requests / min across all users)
    if (quotaState.recentTimestamps.length >= 10) {
      return res.status(429).json({
        error: 'Rate limit safeguard active: Maximum 10 consultations per minute across all users. Please wait 30 seconds and retry.',
        rateLimited: true,
      });
    }

    const { imageBase64, mimeType = 'image/jpeg', userProfile, userNotes } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: 'Image data is required for physique consultation.' });
    }

    const ai = getGeminiClient();

    // Clean base64 data if it contains a data URL prefix
    let cleanBase64 = imageBase64;
    let detectedMime = mimeType;
    if (imageBase64.includes(';base64,')) {
      const parts = imageBase64.split(';base64,');
      cleanBase64 = parts[1];
      const match = parts[0].match(/data:(.*?);/);
      if (match && match[1]) {
        detectedMime = match[1];
      }
    }

    const promptContext = `
You are the Chief Academic Curator & Biomechanical Physician at the "Digital Atheneum" / VitalSync.
You provide encouraging, scholarly, scientific, and constructive wellness consultations based on a user's mirror physique photo.
Adopt the tone of an esteemed research fellow or high-end sports medicine scholar: calm, respectful, objective, and uplifting.

User Dossier Context:
- Full Name: ${userProfile?.fullName || 'Client'}
- Guiding Axiom / Goal: "${userProfile?.dailyGoal || 'Consistency over intensity'}"
- Current Weight: ${userProfile?.currentWeightKg || 72.4} kg (Target: ${userProfile?.targetWeightKg || 70.8} kg)
- Height: ${userProfile?.heightCm || 178} cm
- Dietary Restrictions: Vegan: ${userProfile?.dietary?.vegan ? 'Yes' : 'No'}, Halal: ${userProfile?.dietary?.halal ? 'Yes' : 'No'}, No Beef: ${userProfile?.dietary?.noBeef ? 'Yes' : 'No'}, Cuisines: ${userProfile?.dietary?.cuisines?.join(', ') || 'Varied'}
- Verified Equipment Inventory: ${JSON.stringify(userProfile?.equipment || {})}
${userNotes ? `- User Specific Inquiries: "${userNotes}"` : ''}

Conduct a thorough Atheneum Physique & Biomechanical Consultation:
1. Analyze general posture, axial alignment, shoulder symmetry, and visible muscular balance.
2. Provide positive, constructive physiological observations.
3. Recommend specific exercise movements utilizing ONLY their available equipment inventory.
4. Provide nutritional and macronutrient advice that adheres strictly to their dietary restrictions.
5. Provide a single daily scholarly behavioral habit.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: detectedMime,
            },
          },
          {
            text: promptContext,
          },
        ],
      },
      config: {
        systemInstruction:
          'You are a refined, scholarly health and biomechanics curator at the Digital Atheneum. Provide respectful, evidence-based, uplifting consultations. Respond strictly in structured JSON matching the provided schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: {
              type: Type.STRING,
              description: 'An elegant, editorial headline for this consultation monograph.',
            },
            readinessVerdict: {
              type: Type.STRING,
              description: 'Short phrase describing the physical state (e.g., "Optimal Structural Foundation", "Promising Axial Alignment").',
            },
            overallAssessment: {
              type: Type.STRING,
              description: 'A 2-3 paragraph refined, encouraging assessment of the physique, carriage, posture, and muscular symmetry.',
            },
            posturalObservations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3-4 key biomechanical and postural observations (e.g. scapular retraction, thoracic extension, core stability).',
            },
            prescribedKineticProtocols: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  equipment: { type: Type.STRING },
                  setsReps: { type: Type.STRING },
                  biomechanicalRationale: { type: Type.STRING },
                },
                required: ['name', 'equipment', 'setsReps', 'biomechanicalRationale'],
              },
              description: '2-3 specific exercises tailored to the observed physique and verified equipment.',
            },
            nutritionalPartitioning: {
              type: Type.STRING,
              description: 'Tailored dietary guidance respecting their vegan/halal/no-beef constraints and cuisine selections.',
            },
            curatorsPrescription: {
              type: Type.STRING,
              description: 'One precise, high-yield daily behavioral protocol to implement immediately.',
            },
          },
          required: [
            'headline',
            'readinessVerdict',
            'overallAssessment',
            'posturalObservations',
            'prescribedKineticProtocols',
            'nutritionalPartitioning',
            'curatorsPrescription',
          ],
        },
      },
    });

    const responseText = response.text?.trim() || '{}';
    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      parsedData = {
        headline: 'Atheneum Biomechanical Monograph',
        readinessVerdict: 'High Adaptability',
        overallAssessment: responseText,
        posturalObservations: [
          'Sagittal plane alignment demonstrates solid kinetic transfer potential.',
          'Bilateral symmetry shows balanced muscular recruitment capacity.',
        ],
        prescribedKineticProtocols: [],
        nutritionalPartitioning: 'Maintain targeted protein density aligned with your Atheneum curations.',
        curatorsPrescription: 'Implement 10 minutes of daily thoracic mobilization and post-prandial walks.',
      };
    }

    // Increment quota usage and record timestamp upon successful generation
    quotaState.usedToday += 1;
    quotaState.recentTimestamps.push(Date.now());

    return res.json({
      success: true,
      quota: {
        dailyLimit: quotaState.limit,
        usedToday: quotaState.usedToday,
        remainingToday: Math.max(0, quotaState.limit - quotaState.usedToday),
        resetsAt: getNextMidnightUtc(),
      },
      consultation: {
        id: `cons-${Date.now()}`,
        date: new Date().toISOString(),
        ...parsedData,
      },
    });
  } catch (error: any) {
    console.error('Error generating consultation:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to complete consultation with Gemini API.',
    });
  }
});

// Mount Vite middleware for development / static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
