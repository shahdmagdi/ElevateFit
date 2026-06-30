import { useState } from "react";
import { Apple, Check, X, Link2 } from "lucide-react";
import { mealPlans, healthyTips, foodsToAvoid, foodsToEat } from "../data/diet";
import { useActivity } from "../context/ActivityContext";

const activityLevels = ["Sedentary", "Light", "Moderate", "Active"];
const mealTabs = ["Breakfast", "Lunch", "Dinner", "Snacks"];

export default function DietPlan() {
  const { bodyMetrics } = useActivity();
  const [age, setAge] = useState("28");
  const [weight, setWeight] = useState(bodyMetrics.weight || "80");
  const [height, setHeight] = useState(bodyMetrics.height || "175");
  const [activity, setActivity] = useState("Sedentary");
  const [calories, setCalories] = useState(null);
  const [meal, setMeal] = useState("Breakfast");

  const multipliers = { Sedentary: 1.2, Light: 1.375, Moderate: 1.55, Active: 1.725 };

  const calculate = () => {
    const a = parseFloat(age), w = parseFloat(weight), h = parseFloat(height);
    if (!a || !w || !h) return;
    const bmr = 10 * w + 6.25 * h - 5 * a + 5;
    setCalories(Math.round(bmr * multipliers[activity]));
  };

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <Apple className="w-10 h-10 text-lime-accent mx-auto mb-5" />
        <h1 className="text-5xl font-extrabold mb-6">Nutrition & Diet Plans</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Fuel your body right. Calculate your needs and follow balanced meal plans
          built for Egyptian cuisine.
        </p>
      </div>

      <div className="max-w-xl mx-auto bg-bg-card border border-bg-border rounded-2xl p-8 mb-20">
        <h3 className="text-xl font-bold mb-2">Calorie Calculator</h3>

        {bodyMetrics.bmi ? (
          <p className="text-xs text-gray-500 mb-6 flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5 text-lime-accent" />
            Height & weight pre-filled from your BMI check (BMI {bodyMetrics.bmi}, {bodyMetrics.category}).
          </p>
        ) : (
          <p className="text-xs text-gray-500 mb-6">
            Tip: check your BMI on the Awareness page first to auto-fill this.
          </p>
        )}

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <label className="text-sm text-gray-400 block mb-2">Age</label>
            <input value={age} onChange={(e) => setAge(e.target.value)} type="number"
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-3 py-3 outline-none focus:border-lime-accent" />
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-2">Weight (kg)</label>
            <input value={weight} onChange={(e) => setWeight(e.target.value)} type="number"
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-3 py-3 outline-none focus:border-lime-accent" />
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-2">Height (cm)</label>
            <input value={height} onChange={(e) => setHeight(e.target.value)} type="number"
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-3 py-3 outline-none focus:border-lime-accent" />
          </div>
        </div>

        <label className="text-sm text-gray-400 block mb-3">Activity level</label>
        <div className="grid grid-cols-4 gap-2 mb-6">
          {activityLevels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setActivity(lvl)}
              className={`py-2.5 rounded-lg text-sm font-semibold transition ${
                activity === lvl ? "bg-lime-accent text-black" : "bg-[#1a1a1a] border border-bg-border text-gray-300"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <button
          onClick={calculate}
          className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
        >
          Calculate calories
        </button>

        {calories && (
          <div className="mt-6 text-center bg-[#1a1a1a] rounded-xl p-6">
            <div className="text-4xl font-extrabold text-lime-accent mb-1">{calories}</div>
            <div className="text-gray-400">kcal / day to maintain weight</div>
            {bodyMetrics.bmi && (
              <div className="text-xs text-gray-500 mt-3">
                Based on a BMI of {bodyMetrics.bmi} ({bodyMetrics.category})
              </div>
            )}
          </div>
        )}
      </div>

      <h2 className="text-4xl font-extrabold text-center mb-10">Meal Plans</h2>
      <div className="flex justify-center gap-3 mb-10">
        {mealTabs.map((t) => (
          <button
            key={t}
            onClick={() => setMeal(t)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition ${
              meal === t ? "bg-lime-accent text-black" : "bg-bg-card border border-bg-border text-gray-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {mealPlans[meal].map((m) => (
          <div key={m.name} className="bg-bg-card border border-bg-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">{m.name}</h3>
              <span className="text-lime-accent font-bold">{m.kcal} kcal</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#1a1a1a] rounded-lg py-3 text-center">
                <div className="font-bold">{m.protein}g</div>
                <div className="text-xs text-gray-400">Protein</div>
              </div>
              <div className="bg-[#1a1a1a] rounded-lg py-3 text-center">
                <div className="font-bold">{m.carbs}g</div>
                <div className="text-xs text-gray-400">Carbs</div>
              </div>
              <div className="bg-[#1a1a1a] rounded-lg py-3 text-center">
                <div className="font-bold">{m.fats}g</div>
                <div className="text-xs text-gray-400">Fats</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-4xl font-extrabold text-center mb-10">Healthy Tips</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {healthyTips.map((t) => (
          <div key={t.num} className="bg-bg-card border border-bg-border rounded-2xl p-7">
            <div className="text-3xl font-extrabold text-lime-accent mb-4">{t.num}</div>
            <h3 className="font-bold text-lg mb-2">{t.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8">
          <h3 className="text-red-400 font-bold text-xl mb-6">Foods to avoid</h3>
          <ul className="space-y-4">
            {foodsToAvoid.map((f) => (
              <li key={f} className="flex items-center gap-3 text-gray-200">
                <X className="w-5 h-5 text-red-400 shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8">
          <h3 className="text-green-400 font-bold text-xl mb-6">Foods to eat</h3>
          <ul className="space-y-4">
            {foodsToEat.map((f) => (
              <li key={f} className="flex items-center gap-3 text-gray-200">
                <Check className="w-5 h-5 text-green-400 shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
