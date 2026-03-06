export default function ResultCard({
  cycles,
  timeString,
  durationString,
  quality,
  mode,
}) {
  const isOptimal = quality === 'best';
  const isBedtime = mode === 'wake-at' || mode === 'custom';

  return (
    <div
      className={`rounded-xl p-6 transition-all duration-300 border-2 ${
        isOptimal
          ? 'bg-gradient-to-br from-green-900 to-green-800 border-green-500 shadow-lg shadow-green-500/20'
          : 'bg-gradient-to-br from-slate-700 to-slate-800 border-slate-600'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-white">
            {cycles === 1 ? 'Quick Nap' : `${cycles} Cycles`}
          </h3>
          <p className={`text-sm mt-1 ${isOptimal ? 'text-green-200' : 'text-slate-400'}`}>
            {isOptimal ? '✓ Optimal Sleep' : 'Alternative Option'}
          </p>
        </div>
        {isOptimal && <span className="text-4xl">⭐</span>}
      </div>

      <div className="space-y-3">
        <div>
          <p className={`text-sm font-medium ${isOptimal ? 'text-green-200' : 'text-slate-400'}`}>
            {isBedtime ? 'Bedtime' : 'Wake Time'}
          </p>
          <p className="text-3xl font-bold text-white mt-1">{timeString}</p>
        </div>

        <div>
          <p className={`text-sm font-medium ${isOptimal ? 'text-green-200' : 'text-slate-400'}`}>
            Sleep Duration
          </p>
          <p className="text-lg text-slate-100 mt-1">{durationString}</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-600">
        <p className="text-xs text-slate-300">
          {cycles <= 2 && '🌤️ Good for a quick power nap'}
          {cycles === 3 && '😴 Short sleep, somewhat refreshing'}
          {cycles >= 4 && cycles <= 5 && '😊 Great! You\'ll feel refreshed'}
          {cycles === 6 && '✨ Extended rest, deep sleep'}
        </p>
      </div>
    </div>
  );
}
