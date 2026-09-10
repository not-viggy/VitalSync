import React, { useState, useEffect } from 'react';
import { UserProfile, WorkoutSession, Exercise, ConsultationResult } from '../types';
import { 
  Dumbbell, 
  CheckCircle2, 
  Circle, 
  Timer, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  Building2, 
  Activity, 
  Minus, 
  UserCheck,
  Camera,
  ArrowRight,
  Shield,
  Eye,
  Calendar
} from 'lucide-react';
import { ConsultationScreen } from './ConsultationScreen';

interface FitnessScreenProps {
  userProfile: UserProfile;
  workout: WorkoutSession;
  onToggleSet: (exerciseId: string, setIndex: number) => void;
  onUpdateSet: (exerciseId: string, setIndex: number, reps: number, weightKg: number) => void;
  consultations: ConsultationResult[];
  onSaveConsultation: (consultation: ConsultationResult) => void;
  initialSubTab?: 'workout' | 'consultation';
}

export const FitnessScreen: React.FC<FitnessScreenProps> = ({
  userProfile,
  workout,
  onToggleSet,
  onUpdateSet,
  consultations,
  onSaveConsultation,
  initialSubTab = 'workout',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'workout' | 'consultation'>(initialSubTab);

  // Rest Timer State
  const [restSeconds, setRestSeconds] = useState(90);
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedRestPreset, setSelectedRestPreset] = useState(90);

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && restSeconds > 0) {
      interval = setInterval(() => {
        setRestSeconds((prev) => prev - 1);
      }, 1000);
    } else if (restSeconds === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, restSeconds]);

  const resetTimer = (seconds: number) => {
    setSelectedRestPreset(seconds);
    setRestSeconds(seconds);
    setTimerRunning(false);
  };

  const totalSets = workout.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
  const completedSets = workout.exercises.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
    0
  );

  const latestConsultation = consultations[0] || null;

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      {/* Sub-Navigation Tabs: Workout vs Mirror Consultation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#afb3ae]/15 pb-4">
        <div className="flex items-center gap-2 p-1 bg-[#f4f4f0] rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveSubTab('workout')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium transition-all ${
              activeSubTab === 'workout'
                ? 'bg-[#ffffff] text-[#2f3430] shadow-sm font-semibold'
                : 'text-[#635e59] hover:text-[#2f3430]'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>Today's Workout</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('consultation')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium transition-all ${
              activeSubTab === 'consultation'
                ? 'bg-[#ffffff] text-[#2f3430] shadow-sm font-semibold'
                : 'text-[#635e59] hover:text-[#2f3430]'
            }`}
          >
            <Camera className="w-4 h-4 text-[#5f5e61]" />
            <span>Mirror AI Consultation</span>
            <span className="text-[10px] bg-[#e4e1e6] text-[#2f3430] px-2 py-0.5 rounded-full font-mono font-semibold">
              Free Tier
            </span>
          </button>
        </div>

        {activeSubTab === 'consultation' && (
          <button
            type="button"
            onClick={() => setActiveSubTab('workout')}
            className="text-xs text-[#5f5e61] hover:text-[#2f3430] flex items-center gap-1 font-medium"
          >
            &larr; Return to Workout Plan
          </button>
        )}
      </div>

      {/* When Consultation Sub-Tab is Active: Render the Consultation Engine */}
      {activeSubTab === 'consultation' ? (
        <ConsultationScreen
          userProfile={userProfile}
          consultations={consultations}
          onSaveConsultation={onSaveConsultation}
        />
      ) : (
        /* When Workout Sub-Tab is Active: Render Workout Logging */
        <div className="space-y-10">
          {/* Header & Rest Timer */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2f3430] font-normal">
                  Today's Workout
                </h2>
                <p className="text-[#635e59] text-sm md:text-base">
                  Personalized routines customized to your equipment and goals.
                </p>
              </div>

              {/* Rest Timer */}
              <div className="bg-[#ffffff] p-3.5 px-5 rounded-2xl ambient-shadow flex items-center gap-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#777c77]">
                  <Timer className="w-4 h-4 text-[#5f5e61]" />
                  <span className="hidden sm:inline">Rest Timer:</span>
                  <span className="font-serif text-2xl text-[#2f3430] font-normal">
                    {Math.floor(restSeconds / 60)}:{(restSeconds % 60).toString().padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setTimerRunning(!timerRunning)}
                    className="p-2 rounded-xl bg-[#e4e1e6] hover:bg-[#d6d3d7] text-[#2f3430] transition-colors"
                    title={timerRunning ? 'Pause' : 'Start'}
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => resetTimer(selectedRestPreset)}
                    className="p-2 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] text-[#777c77] hover:text-[#2f3430] transition-colors"
                    title="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                <div className="hidden lg:flex items-center gap-1 text-[11px] text-[#777c77]">
                  {[60, 90, 120].map((s) => (
                    <button
                      key={s}
                      onClick={() => resetTimer(s)}
                      className={`px-2 py-1 rounded-lg ${
                        selectedRestPreset === s ? 'bg-[#5f5e61] text-[#faf7fb]' : 'bg-[#f4f4f0]'
                      }`}
                    >
                      {s}s
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Equipment Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-[#777c77] font-medium mr-1">Available Equipment:</span>
              {userProfile.equipment.gym && (
                <span className="inline-flex items-center gap-1 text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
                  <Building2 className="w-3.5 h-3.5" /> Full Gym Access
                </span>
              )}
              {userProfile.equipment.treadmill && (
                <span className="inline-flex items-center gap-1 text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
                  <Activity className="w-3.5 h-3.5" /> Treadmill
                </span>
              )}
              {userProfile.equipment.dumbbells && (
                <span className="inline-flex items-center gap-1 text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
                  <Dumbbell className="w-3.5 h-3.5" /> Dumbbells
                </span>
              )}
              {userProfile.equipment.pullUpBar && (
                <span className="inline-flex items-center gap-1 text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
                  <Minus className="w-3.5 h-3.5" /> Pull-Up Bar
                </span>
              )}
              {userProfile.equipment.bodyweight && (
                <span className="inline-flex items-center gap-1 text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
                  <UserCheck className="w-3.5 h-3.5" /> Bodyweight
                </span>
              )}
            </div>
          </section>

          {/* Integrated Mirror Consultation Callout */}
          <section className="bg-gradient-to-r from-[#f4f4f0] to-[#ecece8] border border-[#afb3ae]/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-[#ffffff] text-[#2f3430] shadow-sm">
                    <Camera className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5f5e61]">
                    Mirror Physique AI Consultation
                  </span>
                  <span className="text-[10px] bg-[#ffffff] px-2 py-0.5 rounded-full text-[#55514c] font-medium border border-[#afb3ae]/20">
                    Zero-Cost Free Tier Protected
                  </span>
                </div>

                <p className="text-sm text-[#444] leading-relaxed">
                  Upload a mirror photo to get an AI posture and muscle symmetry assessment, with customized exercise adjustments for your equipment.
                </p>

                {latestConsultation && (
                  <div className="pt-1 flex items-center gap-3 text-xs text-[#635e59]">
                    <span className="flex items-center gap-1 text-[#2f3430] font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#777c77]" />
                      Latest check: {latestConsultation.date}
                    </span>
                    <span>•</span>
                    <span className="truncate max-w-md italic">
                      "{latestConsultation.headline}"
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {latestConsultation ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab('consultation')}
                      className="px-4 py-2.5 bg-[#ffffff] border border-[#afb3ae]/30 hover:bg-[#faf9f6] text-[#2f3430] text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 scale-98-tactile-press"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Latest Report</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab('consultation')}
                      className="px-5 py-2.5 bg-[#5f5e61] hover:bg-[#535255] text-[#faf7fb] text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shadow-sm scale-98-tactile-press"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>New Photo</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('consultation')}
                    className="px-5 py-2.5 bg-[#5f5e61] hover:bg-[#535255] text-[#faf7fb] text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shadow-sm scale-98-tactile-press"
                  >
                    <span>Upload Mirror Photo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Main Active Workout Card */}
          <section className="bg-[#ffffff] rounded-2xl p-6 md:p-8 ambient-shadow space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#afb3ae]/15 pb-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#777c77]">
                  Today's Session
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-[#2f3430] font-normal">
                  {workout.title}
                </h3>
                <p className="text-xs text-[#635e59]">
                  Focus: <span className="font-medium text-[#2f3430]">{workout.focus}</span> · Estimated Time: {workout.durationMinutes} min
                </p>
              </div>

              <div className="text-right">
                <div className="text-xs text-[#777c77]">Sets Completed</div>
                <div className="font-serif text-2xl text-[#2f3430]">
                  {completedSets} <span className="text-sm font-sans text-[#777c77]">/ {totalSets} sets</span>
                </div>
                <div className="w-36 bg-[#f4f4f0] h-1.5 rounded-full overflow-hidden mt-1.5">
                  <div
                    className="bg-[#5f5e61] h-full rounded-full transition-all"
                    style={{ width: `${totalSets > 0 ? (completedSets / totalSets) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Exercise Items List */}
            <div className="space-y-8">
              {workout.exercises.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-[#f4f4f0]/60 border border-dashed border-[#afb3ae]/30 space-y-3">
                  <p className="text-sm font-medium text-[#2f3430]">No exercises recorded for this session yet</p>
                  <p className="text-xs text-[#635e59] max-w-md mx-auto">
                    Take a mirror photo in the Mirror AI Consultation tab to receive customized movement prescriptions based on your posture and equipment inventory.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('consultation')}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#5f5e61] text-[#faf7fb] text-xs font-semibold rounded-xl hover:bg-[#525154] transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Open Mirror AI Consultation</span>
                  </button>
                </div>
              ) : (
                workout.exercises.map((exercise, exIndex) => (
                <div key={exercise.id} className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-xl text-[#2f3430] font-medium">
                          {exIndex + 1}. {exercise.name}
                        </span>
                        <span className="text-xs bg-[#f4f4f0] text-[#55514c] px-2.5 py-0.5 rounded-full font-medium">
                          {exercise.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#635e59] max-w-2xl leading-relaxed">
                        Tempo: <span className="font-mono text-[#2f3430]">{exercise.tempo}</span> · {exercise.scholarlyNotes}
                      </p>
                    </div>

                    <span className="text-xs text-[#777c77] uppercase font-mono">
                      Equipment: {exercise.equipmentRequired}
                    </span>
                  </div>

                  {/* Set Tracking Table */}
                  <div className="bg-[#f4f4f0] rounded-xl p-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="text-[#777c77] font-medium border-b border-[#afb3ae]/15 pb-2">
                          <th className="py-2 px-3 w-16">Set</th>
                          <th className="py-2 px-3 w-32">Weight</th>
                          <th className="py-2 px-3 w-28">Target Reps</th>
                          <th className="py-2 px-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#afb3ae]/10">
                        {exercise.sets.map((set, sIndex) => (
                          <tr key={sIndex} className="hover:bg-[#edeeea] transition-colors">
                            <td className="py-2.5 px-3 font-mono font-medium text-[#2f3430]">
                              #{set.setNumber}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  value={set.weightKg}
                                  onChange={(e) =>
                                    onUpdateSet(
                                      exercise.id,
                                      sIndex,
                                      set.reps,
                                      parseFloat(e.target.value) || 0
                                    )
                                  }
                                  className="w-16 bg-[#ffffff] rounded-lg p-1.5 text-center text-xs font-mono text-[#2f3430]"
                                />
                                <span className="text-[#777c77]">kg</span>
                              </div>
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  value={set.reps}
                                  onChange={(e) =>
                                    onUpdateSet(
                                      exercise.id,
                                      sIndex,
                                      parseInt(e.target.value, 10) || 0,
                                      set.weightKg
                                    )
                                  }
                                  className="w-14 bg-[#ffffff] rounded-lg p-1.5 text-center text-xs font-mono text-[#2f3430]"
                                />
                                <span className="text-[#777c77]">reps</span>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  onToggleSet(exercise.id, sIndex);
                                  if (!set.completed) {
                                    resetTimer(selectedRestPreset);
                                    setTimerRunning(true);
                                  }
                                }}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all scale-98-tactile-press inline-flex items-center gap-1.5 ${
                                  set.completed
                                    ? 'bg-[#5f5e61] text-[#faf7fb]'
                                    : 'bg-[#ffffff] text-[#55514c] hover:bg-[#e4e1e6]'
                                }`}
                              >
                                {set.completed ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Logged
                                  </>
                                ) : (
                                  <>
                                    <Circle className="w-3.5 h-3.5 text-[#afb3ae]" /> Complete
                                  </>
                                )}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))
            )}
            </div>
          </section>

          {/* Form Principles & Training Tips */}
          <section className="space-y-4">
            <div className="border-b border-[#afb3ae]/15 pb-2">
              <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
                Form Principles &amp; Training Tips
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#f4f4f0] space-y-2">
                <h4 className="font-serif text-xl text-[#2f3430]">
                  Neutral Spine &amp; Posterior Chain Mechanics
                </h4>
                <p className="text-xs text-[#635e59] leading-relaxed font-sans">
                  Maintaining a flat, neutral back during hip hinges, squats, and rows protects your lumbar spine while maximizing glute and hamstring muscle activation.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#f4f4f0] space-y-2">
                <h4 className="font-serif text-xl text-[#2f3430]">
                  Zone 2 Cardio for Aerobic Recovery
                </h4>
                <p className="text-xs text-[#635e59] leading-relaxed font-sans">
                  Moderate steady-state cardio at a conversational pace (60–70% max heart rate) develops cardiovascular endurance and improves blood flow for faster recovery between strength sessions.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
