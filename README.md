# Sleep Cycle Calculator 🌙

A science-based sleep calculator that helps you determine optimal sleep and wake times based on circadian rhythm and sleep cycle research.

## Demo

<video src="https://github.com/amarshikhar/sleep-cycle-calculator/releases/download/v1.0.0/demo.mp4" width="100%" controls autoplay muted>
  Your browser does not support the video tag.
</video>

## Sleep Science Basics

### What is a Sleep Cycle?

A **sleep cycle** is approximately **90 minutes** long and consists of four stages:
1. **Light Sleep (N1)** - 5-10 minutes
2. **Light Sleep (N2)** - 10-25 minutes
3. **Deep Sleep (N3)** - 20-40 minutes
4. **REM Sleep** - 15-30 minutes

### Why Wake at Cycle Ends?

When you wake at the end of a sleep cycle, you're naturally in lighter stages of sleep, making it easier to wake up feeling refreshed. If you wake during deep sleep, you experience **sleep inertia** - grogginess and difficulty waking.

### Sleep Latency

**Sleep latency** is the time from when you get into bed until you actually fall asleep. The average is:
- **10-20 minutes** for most people
- Can vary based on stress, caffeine, sleep debt, etc.

This matters because your actual sleep time = (# of cycles × 90 min) + sleep latency.

## Installation & Usage

### Basic Installation

```bash
cd sleep-cycle-calculator
python sleep_calculator.py
```

### Interactive Mode (Default)

Run without arguments for an interactive menu:

```bash
python sleep_calculator.py
```

**Options:**
1. **Sleep now** - Shows optimal wake times for each sleep cycle
2. **Wake at specific time** - Shows optimal bedtimes to achieve that wake time
3. **Adjust sleep latency** - Customize your personal sleep onset time
4. **Exit** - Close the calculator

### Command-Line Mode

Calculate wake times if sleeping now:
```bash
python sleep_calculator.py --now
```

Calculate bedtime for a specific wake time (e.g., 7:00 AM IST):
```bash
python sleep_calculator.py --wake 07:00
```

Adjust sleep latency (example: 20 minutes):
```bash
python sleep_calculator.py --now --latency 20
```

### Output Example

```
======================================================================
🌙 SLEEP CYCLE CALCULATOR - WAKE TIMES
======================================================================

If you sleep NOW, here are your optimal wake times:
(Sleep latency: 15 minutes)

Cycles     Sleep Duration       Wake Time       Fresh?
----------------------------------------------------------------------
1          1h 45m              22:45           Good
2          3h 30m              00:30           Good
3          5h 15m              02:15           Good
4          7h 0m               04:00           ✓ Best
5          8h 45m              05:45           ✓ Best
6          10h 30m             07:30           ✓ Best

💡 Tips:
   • 4-6 sleep cycles (6-9 hours) provides the most restful sleep
   • Waking at the end of a cycle helps you feel refreshed
   • Consistency matters - try to keep a regular sleep schedule
```

## Example Scenarios

### Scenario 1: Sleep Now, Wake Refreshed

**Question:** If I sleep now (11:00 PM), when can I wake up?

```bash
python sleep_calculator.py --now
```

**Answer:**
- 1 cycle: 12:45 AM (1h 45m) - Quick nap
- 2 cycles: 2:30 AM (3h 30m) - Short sleep
- **4 cycles: 7:00 AM (7h 0m) - ✓ Recommended**
- **5 cycles: 8:45 AM (8h 45m) - ✓ Recommended**
- 6 cycles: 10:30 AM (10h 30m) - Long sleep

### Scenario 2: Want to Wake at 7:00 AM

**Question:** I need to wake at 7:00 AM IST tomorrow. When should I go to bed?

```bash
python sleep_calculator.py --wake 07:00
```

**Answer:**
- 1 cycle: 5:15 AM - Very short
- 2 cycles: 3:30 AM - Short
- **4 cycles: 11:45 PM - ✓ Recommended**
- **5 cycles: 10:00 PM - ✓ Recommended**
- 6 cycles: 8:15 PM - Early but optimal

### Scenario 3: Accounting for Different Sleep Latency

If you typically take 20-25 minutes to fall asleep:

```bash
python sleep_calculator.py --wake 07:00 --latency 25
```

This adjusts calculations for your specific sleep onset characteristics.

## Sleep Science Tips for Better Rest

### 1. Consistency is Key
- Go to bed and wake up at the same time daily
- This trains your circadian rhythm
- Even on weekends, try to maintain ±30 minutes of consistency

### 2. Create a Sleep Environment
- **Dark:** Use blackout curtains
- **Cool:** 65-68°F (18-20°C) is optimal
- **Quiet:** Use earplugs if needed
- **Comfortable:** Good mattress and pillows

### 3. Sleep Hygiene
- Avoid caffeine after 2:00 PM
- No screens 30-60 minutes before bed
- No heavy meals 2-3 hours before sleep
- Avoid alcohol (disrupts sleep architecture)

### 4. Pre-Sleep Routine
- Dim lights 1 hour before bed
- Gentle stretching or yoga
- Reading or meditation
- Temperature drop helps (warm bath/shower before bed)

### 5. Morning Light Exposure
- Expose yourself to bright light within 1 hour of waking
- This reinforces your circadian rhythm
- Especially important if you're on a different sleep schedule

## How Sleep Cycles Work

### Typical 8-Hour Sleep Night (5 cycles + latency)

```
Time    Sleep Stage        What's Happening
------  ----------------  -----------------------------------------
23:00   Awake → Latency    Trying to fall asleep (15 min)
23:15   N1 (Light)         Dozing off, can wake easily
23:30   N2 (Light)         Heart rate slows, body temp drops
00:00   N3 (Deep)          Deepest sleep, hardest to wake
00:30   REM                Dreaming, eye movement, memory consolidation
01:00   N1 (Light)         CYCLE 1 COMPLETE - Easy to wake now ✓

01:00   N2 (Light)         Cycle 2 begins (repeats)
02:30   (Cycle 2 end)       Easy to wake now ✓

...continues for cycles 3, 4, 5...

07:00   REM                Light sleep, dreams
07:15   WAKE UP            End of cycle 5 - MOST REFRESHED ✓
```

## Understanding Your Sleep Chronotype

### Morning Person (Lark)
- Sleep earlier: 9-10 PM
- Wake earlier: 5-6 AM
- More alert in morning

### Night Person (Owl)
- Sleep later: 12-1 AM
- Wake later: 7-8 AM
- More alert at night

This calculator works for any chronotype - adjust wake times to your schedule.

## Troubleshooting

### "I set an alarm but keep sleeping through it"
- Your sleep latency might be longer (try 20-25 minutes)
- You might need a second alarm
- Place alarm across the room

### "I follow the cycles but still feel tired"
- Check for sleep apnea or other disorders
- You might need 6 cycles instead of 5
- Stress affects sleep quality, not just duration

### "I can't fall asleep in 15 minutes"
- Increase sleep latency to 20-30 minutes
- Your actual sleep latency is longer
- Use relaxation techniques to improve it

## Advanced Features

### Adjusting Sleep Latency

```bash
# If you take 25 minutes to fall asleep
python sleep_calculator.py --wake 07:00 --latency 25
```

### Working with Different Timezones

```bash
# Specify your timezone for clarity
python sleep_calculator.py --now --timezone "IST"
```

## Scientific References

This calculator is based on research from:
- **Kleitman's Basic Rest-Activity Cycle (BRAC)** - 90-minute ultradian rhythm
- **Sleep Architecture** - NIH sleep stage research
- **Circadian Rhythm Science** - Harvard Medical School sleep research
- **Sleep Inertia** - Why waking at cycle ends feels better

## Disclaimer

This calculator provides general guidance based on sleep science. Individual sleep needs vary. If you have sleep disorders, consult a sleep specialist.

## Tips for Using This Tool

1. **First time?** Start with interactive mode to explore different scenarios
2. **Customize latency** - Spend a few days observing how long you actually take to fall asleep
3. **Be consistent** - Your body responds better to regular sleep times
4. **Plan ahead** - Use this to schedule naps (1-2 cycles) or night sleep
5. **Track results** - Keep a sleep log for a week to see what works best

---

**Sweet dreams! 😴** Sleep well and feel refreshed with science-backed sleep timing.
