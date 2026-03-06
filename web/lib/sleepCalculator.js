/**
 * Sleep Cycle Calculator Library
 * Based on 90-minute sleep cycle research
 */

const SLEEP_CYCLE_MINUTES = 90;
const DEFAULT_SLEEP_LATENCY = 15;
const MAX_CYCLES = 6;

export function calculateWakeTimes(sleepTime, sleepLatency = DEFAULT_SLEEP_LATENCY) {
  const results = [];

  for (let cycles = 1; cycles <= MAX_CYCLES; cycles++) {
    const sleepDuration = cycles * SLEEP_CYCLE_MINUTES + sleepLatency;
    const wakeTime = new Date(sleepTime.getTime() + sleepDuration * 60000);

    results.push({
      cycles,
      sleepTime,
      wakeTime,
      sleepDuration,
      timeString: formatTime(wakeTime),
      durationString: formatDuration(sleepDuration),
      quality: cycles >= 4 ? 'best' : 'good',
    });
  }

  return results;
}

export function calculateBedtimes(wakeTime, sleepLatency = DEFAULT_SLEEP_LATENCY) {
  const results = [];

  for (let cycles = 1; cycles <= MAX_CYCLES; cycles++) {
    const sleepDuration = cycles * SLEEP_CYCLE_MINUTES + sleepLatency;
    const bedTime = new Date(wakeTime.getTime() - sleepDuration * 60000);

    results.push({
      cycles,
      bedTime,
      wakeTime,
      sleepDuration,
      timeString: formatTime(bedTime),
      durationString: formatDuration(sleepDuration),
      quality: cycles >= 4 ? 'best' : 'good',
    });
  }

  return results;
}

export function calculateNapDuration(cycles = 1, sleepLatency = DEFAULT_SLEEP_LATENCY) {
  const sleepDuration = cycles * SLEEP_CYCLE_MINUTES + sleepLatency;
  return {
    cycles,
    sleepDuration,
    durationString: formatDuration(sleepDuration),
  };
}

export function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function getTimeString(hours, minutes) {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function parseTimeString(timeString) {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function getCurrentTime() {
  const now = new Date();
  return {
    hours: now.getHours(),
    minutes: now.getMinutes(),
    timeString: formatTime(now),
  };
}

export const SLEEP_TIPS = [
  {
    title: '💡 Why 90 Minutes?',
    description: 'Each sleep cycle is approximately 90 minutes. Waking at the end of a cycle means you\'re in a lighter sleep stage, so you wake up refreshed instead of groggy.',
  },
  {
    title: '😴 Optimal Sleep Duration',
    description: '4-6 sleep cycles (6-9 hours) provides the most restful sleep. Most people feel best with this amount.',
  },
  {
    title: '⏰ Sleep Latency Matters',
    description: 'Sleep latency is the time from getting into bed until you actually fall asleep. Average is 10-20 minutes. Adjust this based on your personal experience.',
  },
  {
    title: '🌙 Consistency is Key',
    description: 'Going to bed and waking at the same time daily trains your circadian rhythm for better sleep.',
  },
  {
    title: '🚫 Avoid Sleep Inertia',
    description: 'Waking during deep sleep causes grogginess (sleep inertia). This calculator helps you wake at cycle ends to avoid this.',
  },
  {
    title: '📱 Light Exposure',
    description: 'Bright light within an hour of waking reinforces your circadian rhythm. Sunlight is best!',
  },
];
