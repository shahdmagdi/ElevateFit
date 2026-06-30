import { createContext, useContext, useState } from "react";

const ActivityContext = createContext(null);

const initialFeed = [
  { id: 1, text: "Logged a 30-min walk — 150 kcal burned" },
  { id: 2, text: "Updated weight to 79 kg" },
  { id: 3, text: "Completed Leg Day workout" },
  { id: 4, text: "Viewed Breakfast meal plan" },
];

export function ActivityProvider({ children }) {
  const [feed, setFeed] = useState(initialFeed);
  const [weeklyMinutes, setWeeklyMinutes] = useState(265);
  const [caloriesToday, setCaloriesToday] = useState(1840);
  const [progressEntries, setProgressEntries] = useState([]);
  const [bodyMetrics, setBodyMetrics] = useState({ height: "", weight: "", bmi: null, category: null });

  const logExerciseCompletion = (exercise) => {
    const kcalNum = parseInt(String(exercise.kcal).match(/\d+/)?.[0] || "0", 10);
    const minNum =
      typeof exercise.minutes === "number"
        ? exercise.minutes
        : parseInt(String(exercise.time).match(/\d+/)?.[0] || "0", 10);

    setFeed((prev) => [
      { id: Date.now(), text: `Completed ${exercise.name} — ${exercise.kcal} burned` },
      ...prev,
    ]);
    setWeeklyMinutes((prev) => prev + minNum);
    setCaloriesToday((prev) => prev + kcalNum);
  };

  const addProgressEntry = (entry) => {
    setProgressEntries((prev) => [entry, ...prev]);
    setFeed((prev) => [
      { id: Date.now(), text: `Logged progress entry — ${entry.weight ? entry.weight + " kg" : "new entry"}` },
      ...prev,
    ]);
  };

  return (
    <ActivityContext.Provider
      value={{
        feed,
        weeklyMinutes,
        caloriesToday,
        progressEntries,
        logExerciseCompletion,
        addProgressEntry,
        bodyMetrics,
        setBodyMetrics,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  return useContext(ActivityContext);
}
