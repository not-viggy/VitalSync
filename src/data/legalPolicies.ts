export type LegalTabType = 'privacy' | 'terms' | 'cookies' | 'disclaimer';

export interface LegalDocument {
  id: LegalTabType;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: {
    heading: string;
    content: string[];
  }[];
}

export const LEGAL_DOCUMENTS: Record<LegalTabType, LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How VitalSync handles and protects your health, workout, and biometric data',
    lastUpdated: 'September 10, 2026',
    sections: [
      {
        heading: '1. Overview and Core Commitment',
        content: [
          'VitalSync ("we", "us", or "our") is committed to protecting your personal privacy and health data. We believe your physical metrics, fitness habits, and nutritional documentation belong strictly to you.',
          'VitalSync operates primarily on a local-first architecture. Your workout logs, dietary entries, weight tracking, and personal goals are stored locally in your browser storage (HTML5 LocalStorage) rather than being transmitted to permanent third-party marketing databases.'
        ]
      },
      {
        heading: '2. Information We Collect and Process',
        content: [
          'Local Profile Data: Height, weight, target weight, dietary restrictions (e.g., Vegan, Halal, No Beef), preferred cuisines, available equipment, and habit checklist history are saved locally on your client device.',
          'Mirror & Physique Photos: When you optionally upload a mirror or physique photo for AI consultation, the image is temporarily transferred to our server backend over encrypted HTTPS/TLS strictly for the duration required to invoke Google Gemini AI for posture, alignment, and muscle symmetry analysis.',
          'No Image Retention: We do not permanently store, train general models on, or sell your physique photos. Once the AI analysis is completed, the image is held solely in your local browser memory unless you choose to delete it.'
        ]
      },
      {
        heading: '3. Third-Party Services and AI Processing',
        content: [
          'We integrate Google Gemini API via an authorized server-side gateway to deliver exercise adaptations, posture evaluations, and nutritional breakdowns.',
          'Only the data strictly necessary for processing (such as the uploaded image and basic equipment parameters) is sent to the Gemini API endpoint. No ad networks, telemetry brokers, or behavioral analytics trackers have access to this payload.'
        ]
      },
      {
        heading: '4. Data Retention, Export, and Deletion Rights',
        content: [
          'Data Sovereignty: You have the right at any time to export your entire wellness history in open, standardized JSON format via the Settings tab.',
          'Instant Local Deletion: You can permanently erase all stored entries, photos, and configurations at any moment using the "Reset All Data" function in Settings or by clearing your browser site data.'
        ]
      },
      {
        heading: '5. Children\'s Privacy',
        content: [
          'VitalSync is not directed at children under the age of 16. We do not knowingly collect or solicit personal information from minors.'
        ]
      },
      {
        heading: '6. Contact & Data Officer',
        content: [
          'If you have questions, feedback, or concerns regarding your privacy rights, please reach out to our privacy team at privacy@vitalsync.app or vicx2029@gmail.com.'
        ]
      }
    ]
  },

  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    subtitle: 'Rules and conditions governing the use of VitalSync services and tools',
    lastUpdated: 'September 10, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        content: [
          'By accessing, browsing, or using the VitalSync web application, you acknowledge that you have read, understood, and agreed to be bound by these Terms and Conditions, our Privacy Policy, Cookie Policy, and Medical Disclaimers.',
          'If you do not agree with any part of these terms, you must immediately discontinue use of the application.'
        ]
      },
      {
        heading: '2. Eligibility and Permitted Use',
        content: [
          'You must be at least 18 years old (or the age of legal majority in your jurisdiction) to use VitalSync.',
          'You are granted a limited, personal, revocable, non-exclusive, and non-transferable license to access and use VitalSync for personal, non-commercial fitness, wellness, and nutritional self-tracking.'
        ]
      },
      {
        heading: '3. Prohibited Conduct',
        content: [
          'You agree not to use the application to upload harmful, offensive, or infringing imagery, or attempt to circumvent server rate limits or daily free quotas.',
          'You agree not to reverse engineer, decompile, scrape, or exploit any portion of the server architecture or AI processing pipeline for competitive or commercial purposes.'
        ]
      },
      {
        heading: '4. Free Tier Quotas & Service Availability',
        content: [
          'VitalSync provides access to AI consultations under a community zero-cost free tier with a daily request quota. Once the global daily cap is reached, AI consultation services will pause until the quota refreshes at midnight UTC.',
          'We reserve the right to modify, suspend, or discontinue any feature at our discretion without prior notice.'
        ]
      },
      {
        heading: '5. Intellectual Property Rights',
        content: [
          'All software code, graphic designs, typography hierarchies, and branding elements associated with VitalSync are the intellectual property of VitalSync and its licensors.',
          'You retain all proprietary rights to your uploaded photos and personal workout logs.'
        ]
      },
      {
        heading: '6. Limitation of Liability',
        content: [
          'To the fullest extent permissible by applicable law, VitalSync and its developers, affiliates, and licensors shall not be liable for any direct, indirect, incidental, punitive, or consequential damages resulting from your use of, or inability to use, the platform or any advice generated therein.'
        ]
      }
    ]
  },

  cookies: {
    id: 'cookies',
    title: 'Cookie & Local Storage Policy',
    subtitle: 'How VitalSync uses web storage and cookies for functional operation',
    lastUpdated: 'September 10, 2026',
    sections: [
      {
        heading: '1. What Are Cookies and Web Storage?',
        content: [
          'Cookies and web storage (such as HTML5 LocalStorage and SessionStorage) are small data files placed on your browser or device that allow a web application to remember your preferences and session state across visits.'
        ]
      },
      {
        heading: '2. Strictly Essential Functional Storage Only',
        content: [
          'VitalSync does NOT use third-party advertising cookies, marketing pixels, cross-site trackers, or commercial fingerprinting scripts.',
          'We strictly utilize browser LocalStorage for essential functional operations, including:',
          '• Storing your user profile settings, height, weight, and dietary preferences.',
          '• Retaining your active workout logs, rest timers, and exercise completion history.',
          '• Saving your daily meal logs, habit checklists, and mirror consultation reports.',
          '• Recording your legal acknowledgment timestamp to ensure compliance.'
        ]
      },
      {
        heading: '3. Why This Storage Is Necessary',
        content: [
          'Because VitalSync is designed to operate locally without requiring third-party cloud accounts or passwords, LocalStorage is technically necessary to keep your fitness logs intact across browser refreshes and sessions.'
        ]
      },
      {
        heading: '4. Managing and Clearing Your Data',
        content: [
          'You have complete control over your browser storage. You can delete all stored keys at any time directly through the "Reset All Data" option in the Settings tab, or through your browser\'s Developer Tools / Privacy Settings under "Clear Cookies and Site Data".'
        ]
      }
    ]
  },

  disclaimer: {
    id: 'disclaimer',
    title: 'Health & Medical Disclaimer',
    subtitle: 'Important safety information regarding exercise, nutrition, and AI-generated advice',
    lastUpdated: 'September 10, 2026',
    sections: [
      {
        heading: '1. Not Healthcare or Medical Advice',
        content: [
          'VITALSYNC AND ALL INFORMATION, CONTENT, MATERIALS, AND RECOMMENDATIONS PROVIDED THROUGH THIS APPLICATION ARE FOR GENERAL INFORMATIONAL AND EDUCATIONAL PURPOSES ONLY.',
          'VitalSync is NOT a licensed healthcare provider, medical clinic, physical therapy clinic, or registered dietician. The content provided is not intended to be a substitute for professional medical advice, clinical diagnosis, or medical treatment.'
        ]
      },
      {
        heading: '2. AI Consultation & Machine Learning Notice',
        content: [
          'The posture checks, form guidance, muscle symmetry assessments, calorie estimates, and routine suggestions are generated algorithmically using Google Gemini artificial intelligence models.',
          'While AI models strive for accuracy, machine learning algorithms can make mistakes, misinterpret photographic angles or lighting, and omit critical biomechanical nuances.',
          'NEVER rely on an AI consultation to diagnose spinal abnormalities, scoliosis, joint pathology, muscle tears, or metabolic disorders. Always confirm biomechanical observations with a certified physical therapist or physician.'
        ]
      },
      {
        heading: '3. Inherent Risks of Physical Exercise',
        content: [
          'Physical exercise, weight training, cardiovascular conditioning, and dietary changes carry inherent risks of serious injury, heart complications, or musculoskeletal damage.',
          'You voluntarily assume all known and unknown risks associated with performing any exercise, stretch, or routine suggested by or tracked within VitalSync.'
        ]
      },
      {
        heading: '4. Physician Consultation Mandate',
        content: [
          'You should consult a physician or certified healthcare specialist before beginning any new exercise routine, resistance regimen, or caloric restriction plan, especially if you have high blood pressure, cardiovascular disease, joint issues, asthma, or are pregnant.',
          'If you experience faintness, dizziness, shortness of breath, or sharp pain at any time while exercising, you must STOP immediately and seek emergency medical attention.'
        ]
      }
    ]
  }
};
