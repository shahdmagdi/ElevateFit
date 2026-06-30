import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { Scale, Activity, CalendarCheck, Flame, Plus, Dumbbell, Apple } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useActivity } from "../context/ActivityContext";

const weightData = [
  { day: "1", weight: 82 },
  { day: "2", weight: 81 },
  { day: "3", weight: 80.5 },
  { day: "4", weight: 80 },
  { day: "5", weight: 79.5 },
  { day: "6", weight: 79 },
];

const activityData = [
  { day: "Mon", min: 30 },
  { day: "Tue", min: 45 },
  { day: "Wed", min: 60 },
  { day: "Thu", min: 20 },
  { day: "Fri", min: 55 },
  { day: "Sat", min: 35 },
  { day: "Sun", min: 20 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { feed, weeklyMinutes, caloriesToday } = useActivity();
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const stats = [
    { icon: Scale, value: "24.2", label: "Current BMI", color: "text-lime-accent", bg: "bg-[#1f2400]" },
    { icon: Activity, value: "79 kg", label: "Weight", color: "text-blue-400", bg: "bg-[#0c1e2e]" },
    { icon: CalendarCheck, value: `${weeklyMinutes} min`, label: "Weekly Activity", color: "text-green-400", bg: "bg-[#0c2419]" },
    { icon: Flame, value: caloriesToday.toLocaleString(), label: "Calories Today", color: "text-red-400", bg: "bg-[#2a1212]" },
  ];

  return (
    <div className="px-8 pt-12 pb-28 max-w-[1850px] mx-auto">
      <h1 className="text-4xl font-extrabold mb-1">
        Welcome back, <span className="text-lime-accent">{user?.name || "there"}</span>
      </h1>
      <p className="text-gray-400 mb-10">{today}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg-card border border-bg-border rounded-2xl p-6">
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-4 ${s.bg}`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div className="text-2xl font-extrabold mb-1">{s.value}</div>
            <div className="text-gray-400 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-6">
          <h3 className="font-bold mb-6">Weight progress</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="day" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis domain={[50, 100]} stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <Line type="monotone" dataKey="weight" stroke="#CFFF04" strokeWidth={3} dot={{ fill: "#CFFF04", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-bg-card border border-bg-border rounded-2xl p-6">
          <h3 className="font-bold mb-6">Weekly activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="day" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <Bar dataKey="min" fill="#5B9BFF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-bg-card border border-bg-border rounded-2xl p-7">
          <h3 className="font-bold mb-5">Quick actions</h3>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={() => navigate("/progress")}
              className="flex-1 flex items-center justify-center gap-2 bg-lime-accent text-black font-semibold py-3.5 rounded-lg hover:brightness-95 transition"
            >
              <Plus className="w-4 h-4" /> Log weight
            </button>
            <button
              onClick={() => navigate("/exercises")}
              className="flex-1 flex items-center justify-center gap-2 bg-[#1a1a1a] border border-bg-border font-semibold py-3.5 rounded-lg hover:bg-[#222] transition"
            >
              <Dumbbell className="w-4 h-4" /> Start exercise
            </button>
            <button
              onClick={() => navigate("/diet-plan")}
              className="flex-1 flex items-center justify-center gap-2 bg-[#1a1a1a] border border-bg-border font-semibold py-3.5 rounded-lg hover:bg-[#222] transition"
            >
              <Apple className="w-4 h-4" /> View diet plan
            </button>
          </div>

          <h3 className="font-bold mb-4">Recent activity</h3>
          <ul>
            {feed.map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3 border-b border-bg-border last:border-0">
                <span className="w-2 h-2 rounded-full bg-lime-accent shrink-0" />
                <span className="text-gray-200 text-sm">{a.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-lime-accent rounded-2xl p-7">
          <h3 className="text-lime-accent font-bold text-lg mb-3">Health tip</h3>
          <p className="text-gray-300 leading-relaxed">
            Aim for 7–9 hours of quality sleep to support recovery and metabolism.
          </p>
          <div className="flex gap-1.5 mt-8">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === 1 ? "w-6 bg-lime-accent" : "w-1.5 bg-bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
