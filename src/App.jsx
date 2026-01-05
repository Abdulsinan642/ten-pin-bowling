import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { calculateScore } from "./utils/bowlingScore";
import { validateBowlingInput } from "./utils/validateInput";
import { parseFrames } from "./utils/parseFrames";
import { calculateRunningTotals } from "./utils/runningTotals";
import { isGameComplete } from "./utils/isGameComplete";




export default function App() {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm({ mode: "onChange", defaultValues: { game: "" } });

  const game = watch("game");

  const score = useMemo(() => {
    if (errors.game) return 0;
    return calculateScore(game);
  }, [game, errors.game]);

  const frames = useMemo(
    () => (errors.game ? [] : parseFrames(game)),
    [game, errors.game]
  );

  const totals = useMemo(
    () => (errors.game ? [] : calculateRunningTotals(game)),
    [game, errors.game]
  );

  const gameComplete = useMemo(() => isGameComplete(game), [game]);

  const handleKeyDown = (e) => {
    if (!gameComplete) return;

    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
    ];

    if (allowedKeys.includes(e.key)) return;
    e.preventDefault();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover b bg-no-repeat relative"
      style={{
        backgroundImage: "url('/bg-bowling.webp')",
      }}
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
      <div className="relative z-10 bg-white w-full max-w-md rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          🎳 BOWLING SCORE
        </h1>

        <input
          {...register("game", { validate: validateBowlingInput })}
          onKeyDown={handleKeyDown}
          placeholder="X2/7-"
          className={`w-full border rounded px-4 py-2 text-lg ${
            gameComplete ? "bg-gray-100" : ""
          }`}
        />

        {errors.game && (
          <p className="text-red-600 mt-2">{errors.game.message}</p>
        )}
        
        {gameComplete && !errors.game && (
          <p className="mt-2 text-green-700 font-semibold text-center">
            ✅ Game Complete!
          </p>
        )}

        <div className="text-center mt-4">
          <p className="text-gray-500">Total Score</p>
          <p className="text-3xl font-bold">{errors.game ? "--" : score}</p>
        </div>
        <div className="grid grid-cols-5 gap-2 mt-6 text-center">
          {Array.from({ length: 10 }).map((_, id) => (
            <div key={id} className="border rounded p-2 bg-gray-50">
              <div className="text-xs text-gray-500">Frame {id + 1}</div>

              <div className="flex justify-center gap-1 mt-1">
                {(frames[id] || []).map((r, i) => (
                  <span
                    key={i}
                    className="w-6 h-6 border rounded flex items-center justify-center"
                  >
                    {r}
                  </span>
                ))}
              </div>

              <div className="text-xs text-blue-600 mt-1">
                {totals[id] ?? ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
