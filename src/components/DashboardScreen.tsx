import React, { useState } from 'react';
import { UserProfile, DailyProtocolItem, MealLogItem, WorkoutSession } from '../types';
import { 
  TrendingDown, 
  Activity, 
  Flame, 
  Moon, 
  CheckCircle2, 
  Circle, 
  Plus, 
  ArrowUpRight, 
  BookOpen, 
  Sparkles,
  BarChart3,
  Dumbbell
} from 'lucide-react';
import { NavTab } from './Sidebar';

interface DashboardScreenProps {
  userProfile: UserProfile;
  protocols: DailyProtocolItem[];
  meals: MealLogItem[];
  workout: WorkoutSession;
  onToggleProtocol: (id: string) => void;
  onAddProtocol: (title: string, category: 'hydration' | 'movement' | 'nutrition' | 'recovery') => void;
  onNavigateTab: (tab: NavTab) => void;
  onUpdateWeight: (newWeight: number) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  userProfile,
  protocols,
  meals,
  workout,
  onToggleProtocol,
  onAddProtocol,
  onNavigateTab,
  onUpdateWeight,
}) => {
  const [newProtocolTitle, setNewProtocolTitle] = useState('');
  const [showAddProtocol, setShowAddProtocol] = useState(false);
  const [editingWeight, setEditingWeight] = useState(false);
  const [tempWeight, setTempWeight] = useState(userProfile.currentWeightKg.toString());

  const totalCalories = meals.reduce((acc, m) => acc + m.calories, 0);
  const totalProtein = meals.reduce((acc, m) => acc + m.protein, 0);
  const completedProtocolsCount = protocols.filter((p) => p.completed).length;

  const handleSaveWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(tempWeight);
    if (!isNaN(val) && val > 0) {
      onUpdateWeight(val);
      setEditingWeight(false);
    }
  };

  const handleCreateProtocol = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProtocolTitle.trim()) {
      onAddProtocol(newProtocolTitle.trim(), 'movement');
      setNewProtocolTitle('');
      setShowAddProtocol(false);
    }
  };

  // 7-day weight trend data for the vertical bar chart in Metric Monolith (matching Image 8.jpeg)
  const weightTrend = [
    { day: 'M', weight: 73.1, heightPct: 75 },
    { day: 'T', weight: 72.9, heightPct: 70 },
    { day: 'W', weight: 72.8, heightPct: 68 },
    { day: 'T', weight: 72.7, heightPct: 65 },
    { day: 'F', weight: 72.5, heightPct: 60 },
    { day: 'S', weight: 72.6, heightPct: 62 },
    { day: 'S', weight: userProfile.currentWeightKg, heightPct: 55, active: true },
  ];

  return (
    <div className="space-y-10 pb-16 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <section className="space-y-2">
        <h2 className="font-serif text-3xl md:text-4xl text-[#2f3430] font-normal leading-tight">
          Good morning{userProfile.fullName?.trim() ? `, ${userProfile.fullName.trim().split(' ')[0]}.` : '.'}
        </h2>
        <p className="text-[#635e59] text-base md:text-lg max-w-2xl leading-relaxed">
          {userProfile.dailyGoal?.trim() ? (
            <>Daily Goal: <span className="font-medium text-[#2f3430]">"{userProfile.dailyGoal}"</span>. Here is your progress and today's schedule.</>
          ) : (
            <>Welcome to your wellness overview. Here is your daily progress and schedule.</>
          )}
        </p>
      </section>

      {/* Primary Section: Metric Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Monolith 1: Body Mass (Mirroring Image 8.jpeg) */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-4 relative group transition-all">
          <div className="flex items-center justify-between text-[#635e59]">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-[#f4f4f0] text-[#2f3430]">
                <BarChart3 className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#777c77]">
                Body Mass
              </span>
            </div>
            <button
              onClick={() => setEditingWeight(!editingWeight)}
              className="text-[11px] text-[#777c77] hover:text-[#2f3430] underline decoration-[#afb3ae]/40"
            >
              {editingWeight ? 'Cancel' : 'Log'}
            </button>
          </div>

          {editingWeight ? (
            <form onSubmit={handleSaveWeight} className="space-y-2 pt-1">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={tempWeight}
                  onChange={(e) => setTempWeight(e.target.value)}
                  className="w-24 bg-[#f4f4f0] rounded-lg p-2 text-xl font-serif text-[#2f3430]"
                  autoFocus
                />
                <span className="text-sm text-[#777c77]">kg</span>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#5f5e61] text-[#faf7fb] text-xs rounded-lg font-medium"
                >
                  Save
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-4xl lg:text-5xl text-[#2f3430] tracking-tight">
                  {userProfile.currentWeightKg > 0 ? userProfile.currentWeightKg.toFixed(1) : '--'}
                </span>
                <span className="text-sm font-medium text-[#777c77]">kg</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#2f3430] font-medium">
                {userProfile.targetWeightKg > 0 ? (
                  <span>Target: {userProfile.targetWeightKg} kg</span>
                ) : (
                  <span className="text-[#777c77]">Target weight not set</span>
                )}
              </div>
            </div>
          )}

          {/* Vertical bar representation */}
          <div className="pt-2">
            <div className="flex items-end justify-between h-14 pt-2 gap-1.5 border-t border-[#afb3ae]/10">
              {weightTrend.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className={`w-full max-w-[14px] rounded-t transition-all ${
                      item.active ? 'bg-[#5f5e61]' : 'bg-[#e8e1db] hover:bg-[#dad3cd]'
                    }`}
                    style={{ height: `${item.heightPct}%` }}
                    title={`${item.weight} kg`}
                  />
                  <span className="text-[10px] text-[#777c77] font-sans">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Recovery Score */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-4">
          <div className="flex items-center justify-between text-[#635e59]">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-[#f4f4f0] text-[#2f3430]">
                <Activity className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#777c77]">
                Recovery Score
              </span>
            </div>
            <span className="text-[10px] bg-[#e6e9e4] text-[#2f3430] font-semibold px-2 py-0.5 rounded-full">
              Optimal
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl lg:text-5xl text-[#2f3430] tracking-tight">
                92
              </span>
              <span className="text-sm font-medium text-[#777c77]">/ 100</span>
            </div>
            <div className="text-xs text-[#635e59]">
              HRV: <strong className="text-[#2f3430]">88 ms</strong> · Resting HR: <strong className="text-[#2f3430]">52 bpm</strong>
            </div>
          </div>

          <div className="pt-2">
            <div className="w-full bg-[#f4f4f0] h-2 rounded-full overflow-hidden">
              <div className="bg-[#5f5e61] h-full rounded-full" style={{ width: '92%' }} />
            </div>
            <p className="text-[11px] text-[#777c77] mt-2">
              Good cardiovascular recovery and training readiness.
            </p>
          </div>
        </div>

        {/* Card 3: Calories */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-4">
          <div className="flex items-center justify-between text-[#635e59]">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-[#f4f4f0] text-[#2f3430]">
                <Flame className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#777c77]">
                Calories &amp; Macros
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('nutrition')}
              className="text-[11px] text-[#777c77] hover:text-[#2f3430] flex items-center gap-0.5"
            >
              Log <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl lg:text-5xl text-[#2f3430] tracking-tight">
                {totalCalories}
              </span>
              <span className="text-sm font-medium text-[#777c77]">/ 2,350 kcal</span>
            </div>
            <div className="text-xs text-[#635e59]">
              Protein: <strong className="text-[#2f3430]">{totalProtein}g</strong> of 155g target
            </div>
          </div>

          <div className="pt-2">
            <div className="w-full bg-[#f4f4f0] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#5f5e61] h-full rounded-full transition-all"
                style={{ width: `${Math.min(100, Math.round((totalCalories / 2350) * 100))}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[#777c77] mt-1.5 font-medium">
              <span>Carbs 170g</span>
              <span>Fat 68g</span>
              <span>{Math.round((totalCalories / 2350) * 100)}% of goal</span>
            </div>
          </div>
        </div>

        {/* Card 4: Sleep */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-4">
          <div className="flex items-center justify-between text-[#635e59]">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-[#f4f4f0] text-[#2f3430]">
                <Moon className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#777c77]">
                Sleep
              </span>
            </div>
            <span className="text-[10px] bg-[#e8e1db] text-[#423f3a] font-semibold px-2 py-0.5 rounded-full">
              24% Deep
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl lg:text-5xl text-[#2f3430] tracking-tight">
                7<span className="text-3xl font-sans">h</span> 48<span className="text-2xl font-sans">m</span>
              </span>
            </div>
            <div className="text-xs text-[#635e59]">
              Efficiency: <strong className="text-[#2f3430]">94%</strong> · Bedtime: <strong className="text-[#2f3430]">10:44 PM</strong>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex h-2 rounded-full overflow-hidden gap-1 bg-[#f4f4f0]">
              <div className="bg-[#535255] h-full" style={{ width: '24%' }} title="Deep Sleep (24%)" />
              <div className="bg-[#635e59] h-full" style={{ width: '22%' }} title="REM Sleep (22%)" />
              <div className="bg-[#afb3ae] h-full" style={{ width: '54%' }} title="Light Sleep (54%)" />
            </div>
            <p className="text-[11px] text-[#777c77] mt-2">
              Solid restorative sleep and recovery.
            </p>
          </div>
        </div>
      </section>

      {/* Middle Layout: Daily Habits & Workout */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Daily Habits Checklist */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-[#afb3ae]/15 pb-2">
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
                Daily Habits
              </h3>
              <span className="text-xs bg-[#f4f4f0] text-[#55514c] px-2.5 py-0.5 rounded-full font-medium">
                {completedProtocolsCount} of {protocols.length} complete
              </span>
            </div>
            <button
              onClick={() => setShowAddProtocol(!showAddProtocol)}
              className="text-xs font-medium text-[#5f5e61] hover:text-[#2f3430] flex items-center gap-1 scale-98-tactile-press"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Habit</span>
            </button>
          </div>

          {showAddProtocol && (
            <form onSubmit={handleCreateProtocol} className="p-4 rounded-xl bg-[#f4f4f0] space-y-3">
              <label className="text-xs font-medium text-[#5c605c] block">
                Add New Habit
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newProtocolTitle}
                  onChange={(e) => setNewProtocolTitle(e.target.value)}
                  placeholder="e.g. 10m Sauna or light mobility"
                  className="flex-1 bg-[#ffffff] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#5f5e61] text-[#faf7fb] rounded-xl text-xs font-medium scale-98-tactile-press"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {protocols.length === 0 ? (
              <div className="p-8 text-center bg-[#ffffff] rounded-xl border border-dashed border-[#afb3ae]/30 space-y-2">
                <p className="text-sm font-medium text-[#2f3430]">No daily habits created yet</p>
                <p className="text-xs text-[#777c77]">Click "+ Add Habit" above to build your daily routine.</p>
              </div>
            ) : (
              protocols.map((protocol) => {
              const categoryColors: Record<string, string> = {
                hydration: 'bg-[#e4e1e6] text-[#525155]',
                movement: 'bg-[#e8e1db] text-[#423f3a]',
                nutrition: 'bg-[#fcf2eb] text-[#615b56]',
                recovery: 'bg-[#e6e9e4] text-[#2f3430]',
              };

              return (
                <div
                  key={protocol.id}
                  onClick={() => onToggleProtocol(protocol.id)}
                  className={`p-4 rounded-xl transition-all cursor-pointer flex items-start justify-between gap-4 select-none ${
                    protocol.completed
                      ? 'bg-[#f4f4f0]/70 opacity-80'
                      : 'bg-[#ffffff] hover:bg-[#f4f4f0] ambient-shadow'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      className="mt-0.5 text-[#5f5e61] transition-transform active:scale-90"
                      aria-label={protocol.completed ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {protocol.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-[#5f5e61] fill-[#e4e1e6]" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#afb3ae]" />
                      )}
                    </button>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-sans text-sm font-medium ${
                            protocol.completed ? 'line-through text-[#777c77]' : 'text-[#2f3430]'
                          }`}
                        >
                          {protocol.title}
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                            categoryColors[protocol.category] || 'bg-[#edeeea] text-[#635e59]'
                          }`}
                        >
                          {protocol.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#635e59] leading-relaxed max-w-xl">
                        {protocol.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#777c77] font-medium shrink-0 pt-0.5">
                    {protocol.timeEstimate}
                  </span>
                </div>
              );
            })
          )}
          </div>
        </div>

        {/* Right Col: Today's Workout */}
        <div className="space-y-4">
          <div className="border-b border-[#afb3ae]/15 pb-2">
            <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
              Today's Workout
            </h3>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#777c77] font-medium">
                {workout.focus}
              </span>
              <span className="text-xs font-medium text-[#2f3430] bg-[#e8e1db] px-2.5 py-0.5 rounded-full">
                {workout.durationMinutes} min
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="font-serif text-xl text-[#2f3430] leading-snug">
                {workout.title}
              </h4>
              <p className="text-xs text-[#635e59]">
                Log exercises, customize sets, and track your daily movements.
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#afb3ae]/10">
              {workout.exercises.length === 0 ? (
                <p className="text-xs text-[#777c77] py-2 text-center">
                  No exercises logged for today yet.
                </p>
              ) : (
                workout.exercises.slice(0, 3).map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between text-xs py-1">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5f5e61]" />
                      <span className="text-[#2f3430] font-medium">{ex.name}</span>
                    </div>
                    <span className="text-[#777c77] font-mono">
                      {ex.sets.filter((s) => s.completed).length}/{ex.sets.length} sets
                    </span>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => onNavigateTab('fitness')}
              className="w-full mt-2 py-3 px-4 bg-[#5f5e61] text-[#faf7fb] text-xs font-medium rounded-xl flex items-center justify-center gap-2 scale-98-tactile-press hover:bg-[#525154] transition-colors"
            >
              <Dumbbell className="w-4 h-4" />
              <span>Open Fitness &amp; Form</span>
            </button>
          </div>
        </div>
      </section>

      {/* Wellness Tip */}
      <section className="bg-[#f4f4f0] p-7 md:p-8 rounded-2xl relative overflow-hidden border border-[#afb3ae]/15">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#777c77] font-semibold">
            <BookOpen className="w-4 h-4 text-[#5f5e61]" />
            <span>Daily Wellness Tip</span>
          </div>

          <h3 className="font-serif text-xl md:text-2xl text-[#2f3430] font-normal leading-snug">
            Morning Sunlight &amp; Energy Balance
          </h3>

          <p className="text-[#635e59] text-sm md:text-base leading-relaxed font-sans">
            Getting 10 to 15 minutes of natural outdoor light shortly after waking sets your circadian rhythm. It supports daytime focus, helps stabilize insulin sensitivity, and promotes easier, deeper sleep at night.
          </p>
        </div>
      </section>
    </div>
  );
};
