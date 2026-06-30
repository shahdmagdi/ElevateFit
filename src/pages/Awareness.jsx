import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { useActivity } from "../context/ActivityContext";

const stats = [
  { value: "39.5%", label: "Adults obese" },
  { value: "15.6%", label: "Have diabetes" },
  { value: "1 in 7", label: "Children overweight" },
  { value: "#1", label: "Obesity in MENA" },
];

const facts = [
  {
    title: "Obesity & Heart Disease",
    text: "Excess weight strains the cardiovascular system and significantly raises the risk of heart attacks and stroke.",
  },
  {
    title: "Type 2 Diabetes",
    text: "Over 90% of type 2 diabetes cases are linked to excess body weight and inactivity, both reversible with lifestyle change.",
  },
  {
    title: "Sedentary Lifestyle",
    text: "Modern routines with long sitting hours and processed food are a major driver of Egypt's rising obesity rates.",
  },
];

export default function Awareness() {
  const { bodyMetrics, setBodyMetrics } = useActivity();
  const [height, setHeight] = useState(bodyMetrics.height || "175");
  const [weight, setWeight] = useState(bodyMetrics.weight || "80");

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) return;
    const bmi = w / (h * h);
    let category = "Normal weight";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else if (bmi >= 30) category = "Obese";
    setBodyMetrics({ height, weight, bmi: bmi.toFixed(1), category });
  };

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl font-extrabold mb-6">Health Awareness</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Understanding obesity and diabetes is the first step toward prevention.
          Here's what every Egyptian should know.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg-card border border-bg-border rounded-2xl p-7 text-center">
            <div className="text-3xl md:text-4xl font-extrabold text-lime-accent mb-2">{s.value}</div>
            <div className="text-gray-400 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-extrabold text-center mb-10">The facts you need to know</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {facts.map((f) => (
          <div key={f.title} className="bg-bg-card border border-bg-border rounded-2xl p-7">
            <h3 className="font-bold text-lg mb-3">{f.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="border border-lime-accent rounded-2xl p-8 mb-20 flex gap-5 items-start">
        <Lightbulb className="w-7 h-7 text-lime-accent shrink-0 mt-1" />
        <div>
          <h3 className="text-lime-accent font-bold text-lg mb-2">Did you know?</h3>
          <p className="text-gray-300 leading-relaxed">
            Egypt has one of the highest obesity rates in the world — nearly 4 in 10 adults
            are obese. Losing just 5–10% of your body weight can dramatically reduce your
            risk of type 2 diabetes and heart disease.
          </p>
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold">Check your BMI</h2>
      </div>

      <div className="max-w-xl mx-auto bg-bg-card border border-bg-border rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6">BMI Calculator</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm text-gray-400 block mb-2">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 text-white outline-none focus:border-lime-accent"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400 block mb-2">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 text-white outline-none focus:border-lime-accent"
            />
          </div>
        </div>
        <button
          onClick={calculateBMI}
          className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
        >
          Calculate BMI
        </button>

        {bodyMetrics.bmi && (
          <div className="mt-6 text-center bg-[#1a1a1a] rounded-xl p-6">
            <div className="text-4xl font-extrabold text-lime-accent mb-1">{bodyMetrics.bmi}</div>
            <div className="text-gray-400">{bodyMetrics.category}</div>
            <p className="text-xs text-gray-500 mt-3">
              This height & weight will also pre-fill the Diet Plan calorie calculator.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
