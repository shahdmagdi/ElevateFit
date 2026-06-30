import { useEffect, useRef, useState } from "react";
import { X, Play, Pause, RotateCcw, Check } from "lucide-react";

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ExerciseTimerModal({ exercise, onClose, onComplete }) {
  const totalSeconds = exercise.minutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const handleStartPause = () => {
    if (secondsLeft === 0) return;
    setRunning((r) => !r);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setFinished(false);
    setSecondsLeft(totalSeconds);
  };

  const handleFinishNow = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setFinished(true);
    setSecondsLeft(0);
  };

  const handleDone = () => {
    onComplete?.(exercise);
    onClose();
  };

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-bg-card border border-bg-border rounded-2xl w-full max-w-md p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-white transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-2">
          <span className="text-4xl">{exercise.emoji}</span>
        </div>
        <h2 className="text-xl font-bold text-center mb-1">{exercise.name}</h2>
        <p className="text-gray-400 text-sm text-center mb-8">
          {exercise.time} · {exercise.kcal}
        </p>

        <div className="relative w-56 h-56 mx-auto mb-8">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#262626"
              strokeWidth="12"
            />
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={finished ? "#4ade80" : "#CFFF04"}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {finished ? (
              <>
                <Check className="w-10 h-10 text-green-400 mb-2" />
                <span className="text-gray-300 text-sm font-semibold">Time's up!</span>
              </>
            ) : (
              <>
                <span className="text-5xl font-extrabold tabular-nums">
                  {formatTime(secondsLeft)}
                </span>
                <span className="text-gray-500 text-sm mt-1">
                  {running ? "In progress" : secondsLeft === totalSeconds ? "Ready to start" : "Paused"}
                </span>
              </>
            )}
          </div>
        </div>

        {!finished ? (
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="bg-[#1a1a1a] border border-bg-border text-gray-300 p-4 rounded-lg hover:bg-[#222] transition"
              aria-label="Reset"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              onClick={handleStartPause}
              className="flex-1 flex items-center justify-center gap-2 bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
            >
              {running ? (
                <>
                  <Pause className="w-5 h-5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" /> {secondsLeft === totalSeconds ? "Start" : "Resume"}
                </>
              )}
            </button>
            <button
              onClick={handleFinishNow}
              className="bg-[#1a1a1a] border border-bg-border text-gray-300 px-5 rounded-lg text-sm font-semibold hover:bg-[#222] transition"
            >
              Finish
            </button>
          </div>
        ) : (
          <button
            onClick={handleDone}
            className="w-full flex items-center justify-center gap-2 bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
          >
            <Check className="w-5 h-5" /> Mark as complete
          </button>
        )}
      </div>
    </div>
  );
}
