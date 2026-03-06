'use client';

import { useState } from 'react';

export default function SleepTips({ tips }) {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <div className="bg-gradient-to-b from-purple-900 to-purple-800 rounded-2xl p-8 border border-purple-700">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-4xl">🧠</span>
        Sleep Science Tips
      </h2>

      <div className="space-y-4">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-purple-800 bg-opacity-50 rounded-lg overflow-hidden border border-purple-600 transition-all duration-300"
          >
            <button
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? -1 : index)
              }
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-purple-700 hover:bg-opacity-50 transition-colors"
            >
              <span className="text-lg font-semibold text-white">
                {tip.title}
              </span>
              <span
                className={`text-2xl transition-transform duration-300 ${
                  expandedIndex === index ? 'rotate-180' : ''
                }`}
              >
                ▼
              </span>
            </button>

            {expandedIndex === index && (
              <div className="px-6 py-4 bg-purple-900 bg-opacity-30 border-t border-purple-600">
                <p className="text-purple-100">{tip.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-purple-700 bg-opacity-30 rounded-lg border border-purple-600">
        <p className="text-sm text-purple-200">
          <span className="font-semibold">Pro Tip:</span> Consistency is key! Try to go to bed and wake up at the same time every day,
          even weekends. Your body's circadian rhythm will thank you.
        </p>
      </div>
    </div>
  );
}
