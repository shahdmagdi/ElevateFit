import { useState } from "react";
import { Trophy } from "lucide-react";
import { useActivity } from "../context/ActivityContext";

export default function Progress() {
  const { progressEntries, addProgressEntry } = useActivity();
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    weight: "",
    bmi: "",
    activity: "",
    notes: "",
  });

  const handleSave = () => {
    if (!form.weight) return;
    addProgressEntry({ ...form });
    setForm({ ...form, weight: "", bmi: "", activity: "", notes: "" });
  };

  // Derive achievement unlock state from real entries
  const totalWeightLost = (() => {
    if (progressEntries.length < 2) return 0;
    const weights = progressEntries
      .map((e) => parseFloat(e.weight))
      .filter((w) => !isNaN(w));
    if (weights.length < 2) return 0;
    // entries are newest-first
    const newest = weights[0];
    const oldest = weights[weights.length - 1];
    return Math.max(0, oldest - newest);
  })();

  const achievements = [
    { name: "First Entry", unlocked: progressEntries.length >= 1 },
    { name: "3 Entries", unlocked: progressEntries.length >= 3 },
    { name: "1 Week Streak", unlocked: progressEntries.length >= 7 },
    { name: "Lost 5kg", unlocked: totalWeightLost >= 5 },
  ];

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-5xl font-extrabold mb-6">Progress Tracker</h1>
        <p className="text-gray-400 text-lg">
          Log your numbers, watch the trends, and celebrate every milestone.
        </p>
      </div>

      <div className="max-w-5xl mx-auto bg-bg-card border border-bg-border rounded-2xl p-8 mb-16">
        <h3 className="text-xl font-bold mb-6">Add new entry</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-5">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent"
          />
          <input
            placeholder="Weight (kg)"
            value={form.weight}
            onChange={(e) => setForm({ ...form, weight: e.target.value })}
            className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
          />
          <input
            placeholder="BMI"
            value={form.bmi}
            onChange={(e) => setForm({ ...form, bmi: e.target.value })}
            className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
          />
          <input
            placeholder="Activity"
            value={form.activity}
            onChange={(e) => setForm({ ...form, activity: e.target.value })}
            className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
          />
          <input
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
          />
        </div>
        <button
          onClick={handleSave}
          className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
        >
          Save entry
        </button>
      </div>

      {progressEntries.length === 0 ? (
        <p className="text-center text-gray-500 mb-20">No entries yet — add your first one above!</p>
      ) : (
        <div className="max-w-5xl mx-auto mb-20 space-y-3">
          {progressEntries.map((e, i) => (
            <div key={i} className="bg-bg-card border border-bg-border rounded-xl px-6 py-4 grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
              <span className="text-gray-400">{e.date}</span>
              <span>{e.weight} kg</span>
              <span>BMI {e.bmi}</span>
              <span>{e.activity}</span>
              <span className="text-gray-400 truncate">{e.notes}</span>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-3xl font-extrabold mb-8">Achievements</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {achievements.map((a) => (
          <div
            key={a.name}
            className={`bg-bg-card border rounded-2xl p-8 text-center transition-colors ${
              a.unlocked ? "border-lime-accent" : "border-bg-border"
            }`}
          >
            <Trophy className={`w-9 h-9 mx-auto mb-4 ${a.unlocked ? "text-lime-accent" : "text-gray-600"}`} />
            <div className={`font-semibold ${a.unlocked ? "text-white" : "text-gray-300"}`}>{a.name}</div>
            {a.unlocked && <div className="text-xs text-lime-accent mt-1">Unlocked</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
