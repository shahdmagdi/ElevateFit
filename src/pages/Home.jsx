import { Link, useNavigate } from "react-router-dom";
import { Bot, TrendingUp, Images, Apple, Dumbbell, LayoutGrid } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Chatbot",
    desc: "Get instant answers about BMI, diet, and exercise from our smart health assistant.",
    badge: "New",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracker",
    desc: "Track your weight, BMI, and activity over time with beautiful charts.",
  },
  {
    icon: Images,
    title: "Before & After",
    desc: "Showcase your transformation and get inspired by real results.",
  },
  {
    icon: Apple,
    title: "Diet Plans",
    desc: "Personalized nutrition plans built for Egyptian cuisine and habits.",
  },
  {
    icon: Dumbbell,
    title: "Gym & Exercises",
    desc: "Curated workouts for every fitness level, from beginner to gym pro.",
  },
  {
    icon: LayoutGrid,
    title: "Admin Dashboard",
    desc: "Doctors and admins manage patients, content, and platform data.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="px-8 pt-28 pb-24 text-center max-w-4xl mx-auto">
        <span className="inline-block border border-lime-accent text-lime-accent text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
          Health platform for Egypt
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-8">
          Take control of your{" "}
          <span className="text-lime-accent">health journey</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Track your BMI, follow personalized diet plans, and access curated exercises
          — all designed to help Egyptians fight obesity and diabetes and build lasting
          healthy habits.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/awareness")}
            className="bg-lime-accent text-black font-semibold px-8 py-4 rounded-xl hover:brightness-95 transition"
          >
            Calculate BMI
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-bg-card border border-bg-border text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#1a1a1a] transition"
          >
            Start your journey
          </button>
        </div>
      </section>

      <section className="px-8 pb-28 max-w-[1850px] mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold mb-3">Powerful features</h2>
          <p className="text-gray-400">Everything you need to elevate your health, in one place.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className={`relative bg-bg-card border rounded-2xl p-8 transition-colors ${
                f.badge ? "border-lime-accent" : "border-bg-border hover:border-gray-600"
              }`}
            >
              {f.badge && (
                <span className="absolute top-6 right-6 bg-lime-accent text-black text-xs font-bold px-3 py-1 rounded-full">
                  {f.badge}
                </span>
              )}
              <div className="bg-[#1a1a1a] w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-lime-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
