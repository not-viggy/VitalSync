import { UserProfile, DailyProtocolItem, MealLogItem, WorkoutSession } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  fullName: 'Julian Barnes',
  dailyGoal: 'Consistency over intensity',
  currentWeightKg: 72.4,
  targetWeightKg: 70.8,
  heightCm: 178,
  dietary: {
    vegan: false,
    halal: true,
    noBeef: true,
    cuisines: ['Indian', 'Eastern', 'Western'],
  },
  equipment: {
    gym: true,
    treadmill: true,
    dumbbells: true,
    pullUpBar: true,
    bodyweight: true,
  },
  physiquePhotos: [
    {
      id: 'doc-1',
      date: '2026-09-01',
      imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop',
      notes: 'Baseline postural alignment and sagittal lumbar curvature assessment.',
      weightKg: 73.1,
    },
  ],
  onboardingCompleted: true, // Can be toggled or previewed
};

export const INITIAL_PROTOCOLS: DailyProtocolItem[] = [
  {
    id: 'p-1',
    title: 'Solar Lux Entrainment',
    description: '15 minutes of unshielded morning photons to calibrate the suprachiasmatic nucleus circadian clock.',
    category: 'recovery',
    completed: true,
    timeEstimate: '15 min',
  },
  {
    id: 'p-2',
    title: 'Mineral & Electrolyte Salinity',
    description: '700ml spring water with 400mg sodium chloride and magnesium glycinate for intracellular osmolarity.',
    category: 'hydration',
    completed: true,
    timeEstimate: '5 min',
  },
  {
    id: 'p-3',
    title: 'Zone II Aerobic Threshold',
    description: 'Steady oxidative phosphorylation keeping blood lactate under 2.0 mmol/L to optimize mitochondrial density.',
    category: 'movement',
    completed: false,
    timeEstimate: '40 min',
  },
  {
    id: 'p-4',
    title: 'Post-Prandial Glycemic Attenuation',
    description: '12-minute gentle walk following the primary midday carbohydrate intake to stimulate GLUT4 translocation.',
    category: 'nutrition',
    completed: false,
    timeEstimate: '12 min',
  },
  {
    id: 'p-5',
    title: 'Nocturnal Photonic Attenuation',
    description: 'Cessation of high-kelvin display illumination 60 minutes prior to target sleep onset.',
    category: 'recovery',
    completed: false,
    timeEstimate: '60 min',
  },
];

export const INITIAL_MEALS: MealLogItem[] = [
  {
    id: 'm-1',
    name: 'Turmeric Moong Dal with Wilted Spinach & Cumin Infusion',
    mealType: 'Breakfast',
    cuisine: 'Indian',
    calories: 460,
    protein: 26,
    carbs: 62,
    fat: 12,
    scholarlyNote: 'Curcumin combined with piperine elevates bioavailability by 2000%; optimizes systemic inflammatory response.',
    timestamp: '08:30 AM',
  },
  {
    id: 'm-2',
    name: 'Steamed Wild Salmon with Miso Glaze & Sesame Bok Choy',
    mealType: 'Lunch',
    cuisine: 'Eastern',
    calories: 620,
    protein: 48,
    carbs: 34,
    fat: 28,
    scholarlyNote: 'Rich in EPA and DHA marine lipids supporting neural myelin sheet integrity and cardiovascular elasticity.',
    timestamp: '01:15 PM',
  },
  {
    id: 'm-3',
    name: 'Ancient Grain Farro with Roasted Beets, Labneh & Walnuts',
    mealType: 'Dinner',
    cuisine: 'Western',
    calories: 580,
    protein: 22,
    carbs: 74,
    fat: 22,
    scholarlyNote: 'Dietary nitrates from Beta vulgaris modulate endothelial nitric oxide synthase, enhancing capillary perfusion.',
    timestamp: '07:45 PM',
  },
];

export const INITIAL_WORKOUT: WorkoutSession = {
  id: 'w-sep-10',
  title: 'Protocol IV: Posterior Kinetic Chain & Scapular Stability',
  focus: 'Mechanical Tension & Structural Integrity',
  durationMinutes: 52,
  completed: false,
  date: '2026-09-10',
  exercises: [
    {
      id: 'ex-1',
      name: 'Romanian Dumbbell Deadlift',
      category: 'Hip Hinge',
      equipmentRequired: 'dumbbells',
      tempo: '3-1-1-0',
      scholarlyNotes: 'Focus on eccentric hamstring elongation while maintaining rigid neutral thoracolumbar positioning.',
      sets: [
        { setNumber: 1, reps: 10, weightKg: 28, completed: true },
        { setNumber: 2, reps: 10, weightKg: 32, completed: true },
        { setNumber: 3, reps: 8, weightKg: 36, completed: false },
      ],
    },
    {
      id: 'ex-2',
      name: 'Pronated Wide-Grip Pull-Up',
      category: 'Vertical Pull',
      equipmentRequired: 'pullUpBar',
      tempo: '2-0-1-1',
      scholarlyNotes: 'Initiate concentric pulling through humeral adduction and downward scapular rotation.',
      sets: [
        { setNumber: 1, reps: 8, weightKg: 0, completed: true },
        { setNumber: 2, reps: 8, weightKg: 0, completed: false },
        { setNumber: 3, reps: 7, weightKg: 0, completed: false },
      ],
    },
    {
      id: 'ex-3',
      name: 'Unilateral Chest-Supported Row',
      category: 'Horizontal Pull',
      equipmentRequired: 'dumbbells',
      tempo: '2-1-1-1',
      scholarlyNotes: 'Minimizes spinal axial shear while isolating the rhomboid major and middle trapezius fibers.',
      sets: [
        { setNumber: 1, reps: 12, weightKg: 20, completed: false },
        { setNumber: 2, reps: 12, weightKg: 20, completed: false },
        { setNumber: 3, reps: 10, weightKg: 22, completed: false },
      ],
    },
    {
      id: 'ex-4',
      name: 'Zone II Incline Treadmill Walk',
      category: 'Aerobic Base',
      equipmentRequired: 'treadmill',
      tempo: '4.8 km/h @ 8% grade',
      scholarlyNotes: 'Preserves eccentric joint health while facilitating lipid substrate oxidation.',
      sets: [
        { setNumber: 1, reps: 25, weightKg: 0, completed: false },
      ],
    },
  ],
};

export const INITIAL_CONSULTATIONS: import('../types').ConsultationResult[] = [
  {
    id: 'cons-initial-1',
    date: '2026-09-08T10:30:00.000Z',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop',
    headline: 'Sagittal Symmetry & Scapulohumeral Balance Monograph',
    readinessVerdict: 'Optimal Structural Foundation',
    overallAssessment:
      'The mirror physique documentation exhibits admirable thoracic posture and balanced bilateral clavicular lines. Axial loading through the spinal column appears naturally poised without excessive anterior pelvic tilt. The pectoral-deltoid junction reveals well-conditioned myofibrillar density with notable potential for expanded posterior chain engagement.\n\nFrom an anthropometric standpoint, your current 72.4 kg weight provides a lean baseline for gradual muscular recomposition toward your target of 70.8 kg. The musculoskeletal frame is well-primed for progressive mechanical tension utilizing your dumbbells and pull-up bar inventory.',
    posturalObservations: [
      'Bilateral acromioclavicular symmetry demonstrates balanced upper trapezius tone without compensatory elevation.',
      'Thoracic spine demonstrates natural 30-degree kyphotic curve with zero indication of computer-neck protraction.',
      'Pelvic orientation remains neutral in the sagittal plane, preserving optimal gluteal and hamstring pre-tension.',
    ],
    prescribedKineticProtocols: [
      {
        name: 'Incline Dumbbell Scapular Retraction',
        equipment: 'Dumbbells',
        setsReps: '3 sets × 12 reps (2-1-2 tempo)',
        biomechanicalRationale: 'Strengthens lower and middle trapezius fibers to anchor the scapulae flush to the ribcage.',
      },
      {
        name: 'Strict Dead-Hang to Active Scapular Pull',
        equipment: 'Pull-up Bar',
        setsReps: '4 sets × 6 reps (3 sec isometric peak)',
        biomechanicalRationale: 'Decompresses the lumbar vertebrae while priming serratus anterior activation.',
      },
    ],
    nutritionalPartitioning:
      'Adhering to your Halal and No Beef parameters, emphasize wild marine lipids, organic poultry, and lentil dhal preparations to hit your 155g daily protein requirement without excess saturated fat.',
    curatorsPrescription:
      'Execute 10 minutes of active thoracic spine foam-rolling or wall angels immediately prior to progressive pulling movements.',
  },
];
