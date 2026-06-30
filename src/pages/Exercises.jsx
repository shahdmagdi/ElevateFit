import { useState } from "react";
import { Clock, Flame } from "lucide-react";
import { exercises, exerciseFilters } from "../data/exercises";
import ExerciseTimerModal from "../components/ExerciseTimerModal";
import { useActivity } from "../context/ActivityContext";

export default function Exercises() {
  const [filter, setFilter] = useState("All Exercises");
  const [activeExercise, setActiveExercise] = useState(null);
  const [justCompleted, setJustCompleted] = useState(null);
  const { logExerciseCompletion } = useActivity();

  const filtered =
    filter === "All Exercises" ? exercises : exercises.filter((e) => e.level === filter);

  const handleComplete = (exercise) => {
    logExerciseCompletion(exercise);
    setJustCompleted(exercise.name);
    setTimeout(() => setJustCompleted(null), 3000);
  };

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold mb-6">Exercise Recommendations</h1>
        <p className="text-gray-400 text-lg">
          Move your body, boost your health. Find the right workout for your fitness level.
        </p>
      </div>

      {justCompleted && (
        <div className="max-w-md mx-auto mb-8 bg-[#0c2419] border border-green-500/40 text-green-300 text-sm font-semibold text-center py-3 rounded-xl">
          Nice work! "{justCompleted}" marked as complete.
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3 mb-14">
        {exerciseFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
              filter === f
                ? "bg-lime-accent text-black"
                : "bg-bg-card border border-bg-border text-gray-300 hover:border-gray-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((ex) => (
          <div key={ex.name} className="bg-bg-card border border-bg-border rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-gradient-to-br from-[#1a2412] to-[#0d1408] h-44 flex items-center justify-center text-6xl">
              {ex.emoji}
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold">{ex.name}</h3>
                <span className="text-xs bg-[#1a1a1a] border border-bg-border px-2.5 py-1 rounded-full text-gray-300">
                  {ex.level}
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-5 flex-1">{ex.desc}</p>
              <div className="flex items-center gap-5 text-sm text-gray-300 mb-5">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> {ex.time}
                </span>
                <span className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-400" /> {ex.kcal}
                </span>
              </div>
              <button
                onClick={() => setActiveExercise(ex)}
                className="w-full bg-lime-accent text-black font-bold py-3 rounded-lg hover:brightness-95 transition"
              >
                Start Exercise
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeExercise && (
        <ExerciseTimerModal
          exercise={activeExercise}
          onClose={() => setActiveExercise(null)}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}
