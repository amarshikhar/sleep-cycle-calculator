'use client';

import { useState, useEffect } from 'react';
import {
  calculateWakeTimes,
  calculateBedtimes,
  getCurrentTime,
  parseTimeString,
  SLEEP_TIPS,
  formatTime,
} from '@/lib/sleepCalculator';
import ResultCard from '@/components/ResultCard';
import SleepTips from '@/components/SleepTips';
import TabButtons from '@/components/TabButtons';

const TABS = {
  SLEEP_NOW: 'sleep-now',
  WAKE_AT: 'wake-at',
  CUSTOM: 'custom',
};

export default function Home() {
  const [activeTab, setActiveTab] = useState(TABS.SLEEP_NOW);
  const [sleepLatency, setSleepLatency] = useState(15);
  const [wakeTimeInput, setWakeTimeInput] = useState('07:00');
  const [sleepTimeInput, setSleepTimeInput] = useState('23:00');
  const [results, setResults] = useState([]);
  const [currentTime, setCurrentTime] = useState(null);

  // Initialize with current time
  useEffect(() => {
    const time = getCurrentTime();
    setCurrentTime(time);
    const now = new Date();
    setSleepTimeInput(formatTime(now).replace(':', '%3A'));
  }, []);

  // Calculate when active tab changes
  useEffect(() => {
    if (!currentTime) return;

    if (activeTab === TABS.SLEEP_NOW) {
      const now = new Date();
      const newResults = calculateWakeTimes(now, sleepLatency);
      setResults(newResults);
    } else if (activeTab === TABS.WAKE_AT) {
      const wakeTime = parseTimeString(wakeTimeInput);
      const newResults = calculateBedtimes(wakeTime, sleepLatency);
      setResults(newResults);
    } else if (activeTab === TABS.CUSTOM) {
      const sleepTime = parseTimeString(sleepTimeInput);
      const newResults = calculateWakeTimes(sleepTime, sleepLatency);
      setResults(newResults);
    }
  }, [activeTab, sleepLatency, wakeTimeInput, sleepTimeInput, currentTime]);

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="text-6xl mb-4">🌙</div>
          <h1 className="text-5xl font-bold text-white mb-2">Sleep Cycle Calculator</h1>
          <p className="text-xl text-slate-300">
            Calculate optimal sleep and wake times based on sleep science
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 mb-8 border border-slate-700">
          {/* Sleep Latency Slider */}
          <div className="mb-8 pb-8 border-b border-slate-700">
            <div className="flex justify-between items-center mb-4">
              <label className="text-lg font-semibold text-slate-100">
                Sleep Latency (Time to Fall Asleep)
              </label>
              <div className="text-2xl font-bold text-blue-400">{sleepLatency} min</div>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              value={sleepLatency}
              onChange={(e) => setSleepLatency(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <p className="text-sm text-slate-400 mt-2">
              Average person takes 10-20 minutes. Adjust based on your experience.
            </p>
          </div>

          {/* Tabs */}
          <TabButtons activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === TABS.SLEEP_NOW && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-4">
                  If You Sleep Now, When Should You Wake?
                </h2>
                <p className="text-slate-300 mb-6">
                  Based on your current time: <span className="font-semibold text-blue-400">{currentTime?.timeString}</span>
                </p>
              </div>
            )}

            {activeTab === TABS.WAKE_AT && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-4">
                  When Should You Sleep for a Specific Wake Time?
                </h2>
                <div className="space-y-3">
                  <label className="block">
                    <span className="text-slate-300 text-sm font-medium">Desired Wake Time</span>
                    <input
                      type="time"
                      value={wakeTimeInput}
                      onChange={(e) => setWakeTimeInput(e.target.value)}
                      className="mt-2 w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </label>
                </div>
              </div>
            )}

            {activeTab === TABS.CUSTOM && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Custom Sleep Time
                </h2>
                <p className="text-slate-300 mb-6">
                  Enter a specific bedtime to see when you'll wake up
                </p>
                <div className="space-y-3">
                  <label className="block">
                    <span className="text-slate-300 text-sm font-medium">What Time Are You Going to Bed?</span>
                    <input
                      type="time"
                      value={sleepTimeInput}
                      onChange={(e) => setSleepTimeInput(e.target.value)}
                      className="mt-2 w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {results.map((result) => (
                <ResultCard
                  key={result.cycles}
                  cycles={result.cycles}
                  timeString={result.timeString}
                  durationString={result.durationString}
                  quality={result.quality}
                  mode={activeTab}
                />
              ))}
            </div>

            {/* Info Box */}
            <div className="bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-300 mb-3">💡 Recommendation</h3>
              <p className="text-slate-100">
                For the most refreshing sleep, aim for <span className="font-bold text-blue-400">4-6 sleep cycles</span> ({' '}
                {results[3]?.durationString} to {results[5]?.durationString}). This gives your body enough time to go through
                multiple complete sleep cycles and wake feeling refreshed.
              </p>
            </div>
          </div>
        )}

        {/* Sleep Tips */}
        <SleepTips tips={SLEEP_TIPS} />

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-slate-700">
          <p className="text-slate-400 text-sm">
            Based on sleep science research. Individual needs may vary. Consult a sleep specialist for sleep disorders.
          </p>
        </footer>
      </div>
    </main>
  );
}
