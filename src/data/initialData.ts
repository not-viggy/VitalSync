import { UserProfile, DailyProtocolItem, MealLogItem, WorkoutSession } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  fullName: '',
  dailyGoal: '',
  currentWeightKg: 0,
  targetWeightKg: 0,
  heightCm: 0,
  dietary: {
    vegan: false,
    halal: false,
    noBeef: false,
    cuisines: [],
  },
  equipment: {
    gym: false,
    treadmill: false,
    dumbbells: false,
    pullUpBar: false,
    bodyweight: false,
  },
  physiquePhotos: [],
  onboardingCompleted: false,
};

export const INITIAL_PROTOCOLS: DailyProtocolItem[] = [];

export const INITIAL_MEALS: MealLogItem[] = [];

export const INITIAL_WORKOUT: WorkoutSession = {
  id: 'workout-today',
  title: "Today's Session",
  focus: 'General Conditioning',
  durationMinutes: 45,
  completed: false,
  date: new Date().toISOString().split('T')[0],
  exercises: [],
};

export const INITIAL_CONSULTATIONS: import('../types').ConsultationResult[] = [];

