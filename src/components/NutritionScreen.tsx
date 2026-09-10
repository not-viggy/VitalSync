import React, { useState } from 'react';
import { UserProfile, MealLogItem } from '../types';
import { Plus, Check, Utensils, Sparkles, BookOpen, AlertCircle, Apple } from 'lucide-react';

interface NutritionScreenProps {
  userProfile: UserProfile;
  meals: MealLogItem[];
  onAddMeal: (newMeal: Omit<MealLogItem, 'id'>) => void;
  onRemoveMeal: (id: string) => void;
}

export const NutritionScreen: React.FC<NutritionScreenProps> = ({
  userProfile,
  meals,
  onAddMeal,
  onRemoveMeal,
}) => {
  const [showLogModal, setShowLogModal] = useState(false);
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState(userProfile.dietary.cuisines[0] || 'Eastern');
  const [mealType, setMealType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Sustenance'>('Lunch');
  const [calories, setCalories] = useState('520');
  const [protein, setProtein] = useState('38');
  const [carbs, setCarbs] = useState('45');
  const [fat, setFat] = useState('16');
  const [scholarlyNote, setScholarlyNote] = useState('');

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  const targetCalories = 2350;
  const targetProtein = 155;
  const targetCarbs = 240;
  const targetFat = 70;

  const handleSubmitMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddMeal({
      name: name.trim(),
      cuisine,
      mealType,
      calories: parseInt(calories, 10) || 0,
      protein: parseInt(protein, 10) || 0,
      carbs: parseInt(carbs, 10) || 0,
      fat: parseInt(fat, 10) || 0,
      scholarlyNote: scholarlyNote.trim() || 'Balanced meal aligned with nutritional goals.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setName('');
    setScholarlyNote('');
    setShowLogModal(false);
  };

  // Curated recipes based on dietary selections
  const curatedArchive = [
    {
      title: 'Tandoori Spiced Chickpeas & Vegetables',
      cuisine: 'Indian',
      suitableFor: 'Vegan • Halal',
      calories: 420,
      protein: 22,
      note: 'Rich in plant-based protein and dietary fiber to keep energy steady throughout the afternoon.',
    },
    {
      title: 'Glazed Black Cod with Steamed Greens',
      cuisine: 'Eastern',
      suitableFor: 'Halal • No Beef',
      calories: 540,
      protein: 42,
      note: 'Excellent source of lean protein and heart-healthy omega-3 fatty acids for muscle recovery.',
    },
    {
      title: 'Mushroom & Ancient Grain Bowl',
      cuisine: 'Western',
      suitableFor: 'Halal • No Beef',
      calories: 490,
      protein: 18,
      note: 'Complex carbohydrates and dietary fiber provide sustained energy and support gut health.',
    },
  ];

  return (
    <div className="space-y-12 pb-16 max-w-7xl mx-auto">
      {/* Header & Active Curation Badges */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2f3430] font-normal">
              Nutrition &amp; Meals
            </h2>
            <p className="text-[#635e59] text-sm md:text-base">
              Macronutrient tracking and balanced meal planning.
            </p>
          </div>

          <button
            onClick={() => setShowLogModal(true)}
            className="px-5 py-3 bg-[#5f5e61] text-[#faf7fb] text-xs font-semibold rounded-xl flex items-center gap-2 scale-98-tactile-press hover:opacity-95 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Log Meal</span>
          </button>
        </div>

        {/* Dietary Status Pill Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs text-[#777c77] font-medium mr-1">Dietary Preferences:</span>
          {userProfile.dietary.vegan && (
            <span className="text-xs bg-[#e4e1e6] text-[#2f3430] px-3 py-1 rounded-full font-medium">
              Vegan
            </span>
          )}
          {userProfile.dietary.halal && (
            <span className="text-xs bg-[#e8e1db] text-[#423f3a] px-3 py-1 rounded-full font-medium">
              Halal
            </span>
          )}
          {userProfile.dietary.noBeef && (
            <span className="text-xs bg-[#fcf2eb] text-[#615b56] px-3 py-1 rounded-full font-medium">
              No Beef
            </span>
          )}
          {userProfile.dietary.cuisines.map((c) => (
            <span key={c} className="text-xs bg-[#f4f4f0] text-[#55514c] px-3 py-1 rounded-full font-medium">
              {c} Cuisine
            </span>
          ))}
        </div>
      </section>

      {/* Metric Breakdown Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Calories */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-2">
          <span className="text-xs text-[#777c77] font-medium uppercase tracking-wider">
            Calories
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[#2f3430] font-normal">
              {totalCalories}
            </span>
            <span className="text-xs text-[#777c77]">/ {targetCalories} kcal</span>
          </div>
          <div className="w-full bg-[#f4f4f0] h-1.5 rounded-full overflow-hidden mt-2">
            <div
              className="bg-[#5f5e61] h-full rounded-full"
              style={{ width: `${Math.min(100, (totalCalories / targetCalories) * 100)}%` }}
            />
          </div>
        </div>

        {/* Protein */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-2">
          <span className="text-xs text-[#777c77] font-medium uppercase tracking-wider">
            Protein
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[#2f3430] font-normal">
              {totalProtein}
            </span>
            <span className="text-xs text-[#777c77]">/ {targetProtein} g</span>
          </div>
          <div className="w-full bg-[#f4f4f0] h-1.5 rounded-full overflow-hidden mt-2">
            <div
              className="bg-[#535255] h-full rounded-full"
              style={{ width: `${Math.min(100, (totalProtein / targetProtein) * 100)}%` }}
            />
          </div>
        </div>

        {/* Carbohydrates */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-2">
          <span className="text-xs text-[#777c77] font-medium uppercase tracking-wider">
            Carbohydrates
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[#2f3430] font-normal">
              {totalCarbs}
            </span>
            <span className="text-xs text-[#777c77]">/ {targetCarbs} g</span>
          </div>
          <div className="w-full bg-[#f4f4f0] h-1.5 rounded-full overflow-hidden mt-2">
            <div
              className="bg-[#afb3ae] h-full rounded-full"
              style={{ width: `${Math.min(100, (totalCarbs / targetCarbs) * 100)}%` }}
            />
          </div>
        </div>

        {/* Lipids */}
        <div className="bg-[#ffffff] p-6 rounded-xl ambient-shadow space-y-2">
          <span className="text-xs text-[#777c77] font-medium uppercase tracking-wider">
            Fats
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl text-[#2f3430] font-normal">
              {totalFat}
            </span>
            <span className="text-xs text-[#777c77]">/ {targetFat} g</span>
          </div>
          <div className="w-full bg-[#f4f4f0] h-1.5 rounded-full overflow-hidden mt-2">
            <div
              className="bg-[#635e59] h-full rounded-full"
              style={{ width: `${Math.min(100, (totalFat / targetFat) * 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Meal Chronology */}
      <section className="space-y-4">
        <div className="border-b border-[#afb3ae]/15 pb-2">
          <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
            Today's Meals
          </h3>
        </div>

        <div className="space-y-3">
          {meals.length === 0 ? (
            <div className="p-8 text-center bg-[#ffffff] rounded-xl border border-dashed border-[#afb3ae]/30 space-y-2">
              <p className="text-sm font-medium text-[#2f3430]">No meals logged for today</p>
              <p className="text-xs text-[#777c77]">Click "+ Log Meal" above to record breakfast, lunch, dinner, or snacks.</p>
            </div>
          ) : (
            meals.map((meal) => (
              <div
                key={meal.id}
                className="bg-[#ffffff] p-5 rounded-xl ambient-shadow space-y-3 relative group"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#f4f4f0] text-[#55514c]">
                        {meal.mealType}
                      </span>
                      <h4 className="font-serif text-lg md:text-xl text-[#2f3430] font-medium">
                        {meal.name}
                      </h4>
                      <span className="text-xs text-[#777c77] font-sans">
                        ({meal.cuisine})
                      </span>
                    </div>
                    {meal.scholarlyNote && (
                      <p className="text-xs text-[#635e59] italic max-w-3xl leading-relaxed">
                        "{meal.scholarlyNote}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-serif text-lg text-[#2f3430] font-normal">
                        {meal.calories} <span className="text-xs font-sans text-[#777c77]">kcal</span>
                      </div>
                      <div className="text-[11px] text-[#777c77] space-x-1.5">
                        <span>P: {meal.protein}g</span>
                        <span>•</span>
                        <span>C: {meal.carbs}g</span>
                        <span>•</span>
                        <span>F: {meal.fat}g</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveMeal(meal.id)}
                      className="text-xs text-[#afb3ae] hover:text-[#9e422c] opacity-0 group-hover:opacity-100 transition-opacity p-1"
                      title="Remove entry"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Curated Recipes Archive */}
      <section className="space-y-4">
        <div className="border-b border-[#afb3ae]/15 pb-2 flex items-center justify-between">
          <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
            Meal Suggestions
          </h3>
          <span className="text-xs text-[#777c77]">
            Matched to {userProfile.dietary?.cuisines?.length ? userProfile.dietary.cuisines.join(', ') : 'clean whole-food'} traditions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {curatedArchive.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-[#f4f4f0] space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#777c77]">
                  <span className="font-semibold uppercase tracking-wider">{item.cuisine}</span>
                  <span>{item.suitableFor}</span>
                </div>
                <h4 className="font-serif text-xl text-[#2f3430] leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#635e59] leading-relaxed">
                  {item.note}
                </p>
              </div>

              <div className="pt-3 border-t border-[#afb3ae]/20 flex items-center justify-between text-xs">
                <span className="font-serif text-sm text-[#2f3430]">
                  {item.calories} kcal · {item.protein}g protein
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onAddMeal({
                      name: item.title,
                      mealType: 'Dinner',
                      cuisine: item.cuisine,
                      calories: item.calories,
                      protein: item.protein,
                      carbs: 45,
                      fat: 14,
                      scholarlyNote: item.note,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    })
                  }
                  className="px-3 py-1.5 rounded-lg bg-[#e4e1e6] hover:bg-[#d6d3d7] text-[#2f3430] font-medium transition-colors"
                >
                  Add to Log
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal for Logging Meal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-[#2f3430]/30 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#ffffff] rounded-2xl p-6 md:p-8 max-w-lg w-full ambient-shadow space-y-6">
            <div className="flex items-center justify-between border-b border-[#afb3ae]/15 pb-3">
              <h3 className="font-serif text-2xl text-[#2f3430]">Log Meal</h3>
              <button
                onClick={() => setShowLogModal(false)}
                className="text-[#777c77] hover:text-[#2f3430] text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitMeal} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#5c605c]">Meal Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Lentil & Veggie Bowl"
                  className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
                  required
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#5c605c]">Meal Type</label>
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value as any)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Sustenance">Snack</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#5c605c]">Cuisine</label>
                  <select
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
                  >
                    <option value="Indian">Indian</option>
                    <option value="Eastern">Eastern</option>
                    <option value="Western">Western</option>
                    <option value="Mediterranean">Mediterranean</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#5c605c]">Calories</label>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#5c605c]">Protein (g)</label>
                  <input
                    type="number"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#5c605c]">Carbs (g)</label>
                  <input
                    type="number"
                    value={carbs}
                    onChange={(e) => setCarbs(e.target.value)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#5c605c]">Fat (g)</label>
                  <input
                    type="number"
                    value={fat}
                    onChange={(e) => setFat(e.target.value)}
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#5c605c]">Notes (Optional)</label>
                <input
                  type="text"
                  value={scholarlyNote}
                  onChange={(e) => setScholarlyNote(e.target.value)}
                  placeholder="e.g. High fiber, post-workout"
                  className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2.5 text-xs text-[#635e59] hover:bg-[#f4f4f0] rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#5f5e61] text-[#faf7fb] text-xs font-medium rounded-xl scale-98-tactile-press"
                >
                  Record Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
