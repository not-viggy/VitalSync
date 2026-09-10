export interface DietaryPreferences {
  vegan: boolean;
  halal: boolean;
  noBeef: boolean;
  cuisines: string[];
}

export interface EquipmentInventory {
  gym: boolean;
  treadmill: boolean;
  dumbbells: boolean;
  pullUpBar: boolean;
  bodyweight: boolean;
}

export interface PhysiqueEntry {
  id: string;
  date: string;
  imageUrl: string;
  notes?: string;
  weightKg?: number;
}

export interface UserProfile {
  fullName: string;
  dailyGoal: string;
  currentWeightKg: number;
  targetWeightKg: number;
  heightCm: number;
  dietary: DietaryPreferences;
  equipment: EquipmentInventory;
  physiquePhotos: PhysiqueEntry[];
  onboardingCompleted: boolean;
}

export interface DailyProtocolItem {
  id: string;
  title: string;
  description: string;
  category: 'hydration' | 'movement' | 'nutrition' | 'recovery';
  completed: boolean;
  timeEstimate: string;
}

export interface MealLogItem {
  id: string;
  name: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Sustenance';
  cuisine: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  scholarlyNote?: string;
  timestamp: string;
}

export interface ExerciseSet {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  equipmentRequired: keyof EquipmentInventory;
  sets: ExerciseSet[];
  scholarlyNotes: string;
  tempo: string;
}

export interface WorkoutSession {
  id: string;
  title: string;
  focus: string;
  durationMinutes: number;
  completed: boolean;
  date: string;
  exercises: Exercise[];
}

export interface PrescribedKineticProtocol {
  name: string;
  equipment: string;
  setsReps: string;
  biomechanicalRationale: string;
}

export interface ConsultationResult {
  id: string;
  date: string;
  headline: string;
  readinessVerdict: string;
  overallAssessment: string;
  posturalObservations: string[];
  prescribedKineticProtocols: PrescribedKineticProtocol[];
  nutritionalPartitioning: string;
  curatorsPrescription: string;
  imageUrl?: string;
}
