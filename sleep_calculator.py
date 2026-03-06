#!/usr/bin/env python3
"""
Sleep Cycle Calculator - Based on Sleep Science

Sleep science principles:
- A complete sleep cycle is approximately 90 minutes
- Most people have 4-6 sleep cycles per night
- You feel most refreshed when waking at the end of a cycle
- Sleep latency (time to fall asleep) is typically 10-20 minutes

Usage:
1. Calculate wake times if you sleep now
2. Calculate bedtime for a desired wake time
"""

from datetime import datetime, timedelta
import sys

class SleepCycleCalculator:
    """
    Calculates optimal sleep and wake times based on 90-minute sleep cycles.
    """

    # Sleep science constants
    SLEEP_CYCLE_MINUTES = 90
    SLEEP_LATENCY_MIN = 10  # Minimum time to fall asleep (minutes)
    SLEEP_LATENCY_MAX = 20  # Maximum time to fall asleep (minutes)
    MAX_CYCLES = 6  # Maximum sleep cycles to suggest

    def __init__(self, sleep_latency=15):
        """
        Initialize the calculator.

        Args:
            sleep_latency: Time (in minutes) from bed to sleep. Default 15 min.
        """
        self.sleep_latency = sleep_latency

    def calculate_wake_times(self, current_time=None, timezone_str="IST"):
        """
        Calculate optimal wake times if you sleep now.

        Args:
            current_time: datetime object. If None, uses current time.
            timezone_str: Timezone string (default: IST)

        Returns:
            List of (cycles, bedtime, wake_time, time_to_sleep) tuples
        """
        if current_time is None:
            current_time = datetime.now()

        bedtime = current_time
        results = []

        for cycles in range(1, self.MAX_CYCLES + 1):
            sleep_duration = (cycles * self.SLEEP_CYCLE_MINUTES) + self.sleep_latency
            wake_time = bedtime + timedelta(minutes=sleep_duration)

            results.append({
                'cycles': cycles,
                'bedtime': bedtime,
                'wake_time': wake_time,
                'sleep_duration': sleep_duration,
                'timezone': timezone_str
            })

        return results

    def calculate_bedtime(self, wake_time, timezone_str="IST"):
        """
        Calculate when to go to bed for a desired wake time.

        Args:
            wake_time: datetime object of desired wake time
            timezone_str: Timezone string (default: IST)

        Returns:
            List of (cycles, bedtime, sleep_duration) tuples
        """
        results = []

        for cycles in range(1, self.MAX_CYCLES + 1):
            sleep_duration = (cycles * self.SLEEP_CYCLE_MINUTES) + self.sleep_latency
            bedtime = wake_time - timedelta(minutes=sleep_duration)

            results.append({
                'cycles': cycles,
                'bedtime': bedtime,
                'wake_time': wake_time,
                'sleep_duration': sleep_duration,
                'timezone': timezone_str
            })

        return results

    def format_time(self, dt):
        """Format datetime as HH:MM (24-hour format)"""
        return dt.strftime("%H:%M")

    def format_duration(self, minutes):
        """Format duration in minutes to HH:MM format"""
        hours = minutes // 60
        mins = minutes % 60
        return f"{hours}h {mins}m"

    def print_wake_times(self, results):
        """Pretty print wake time calculations"""
        print("\n" + "="*70)
        print("🌙 SLEEP CYCLE CALCULATOR - WAKE TIMES")
        print("="*70)
        print(f"\nIf you sleep NOW, here are your optimal wake times:")
        print(f"(Sleep latency: {self.sleep_latency} minutes)\n")

        print(f"{'Cycles':<10} {'Sleep Duration':<20} {'Wake Time':<15} {'Fresh?':<10}")
        print("-"*70)

        for result in results:
            wake_time_str = self.format_time(result['wake_time'])
            duration_str = self.format_duration(result['sleep_duration'])
            cycles = result['cycles']

            # Mark 6-8 hour sleep as most optimal
            fresh_mark = "✓ Best" if cycles >= 4 else "Good"

            print(f"{cycles:<10} {duration_str:<20} {wake_time_str:<15} {fresh_mark:<10}")

        print("\n💡 Tips:")
        print("   • 4-6 sleep cycles (6-9 hours) provides the most restful sleep")
        print("   • Waking at the end of a cycle helps you feel refreshed")
        print("   • Consistency matters - try to keep a regular sleep schedule")
        print("="*70 + "\n")

    def print_bedtimes(self, results):
        """Pretty print bedtime calculations"""
        print("\n" + "="*70)
        print("🛏️  SLEEP CYCLE CALCULATOR - BEDTIMES")
        print("="*70)
        print(f"\nTo wake up at {self.format_time(results[0]['wake_time'])}, here's when to go to bed:")
        print(f"(Sleep latency: {self.sleep_latency} minutes)\n")

        print(f"{'Cycles':<10} {'Sleep Duration':<20} {'Bedtime':<15} {'Fresh?':<10}")
        print("-"*70)

        for result in results:
            bedtime_str = self.format_time(result['bedtime'])
            duration_str = self.format_duration(result['sleep_duration'])
            cycles = result['cycles']

            fresh_mark = "✓ Best" if cycles >= 4 else "Good"

            print(f"{cycles:<10} {duration_str:<20} {bedtime_str:<15} {fresh_mark:<10}")

        print("\n💡 Tips:")
        print("   • Choose a bedtime that lets you complete 4+ sleep cycles")
        print("   • Earlier bedtimes are often easier to stick to")
        print("   • Factor in your actual sleep latency (when you fall asleep)")
        print("="*70 + "\n")


def interactive_mode():
    """Interactive menu for the sleep calculator"""
    calculator = SleepCycleCalculator()

    while True:
        print("\n" + "="*70)
        print("🌙 SLEEP CYCLE CALCULATOR 🌙")
        print("="*70)
        print("\nChoose an option:")
        print("1. If I sleep NOW, when can I wake up feeling fresh?")
        print("2. I want to wake at a specific time - when should I sleep?")
        print("3. Adjust sleep latency (currently {} minutes)".format(calculator.sleep_latency))
        print("4. Exit")
        print("-"*70)

        choice = input("\nEnter your choice (1-4): ").strip()

        if choice == "1":
            results = calculator.calculate_wake_times()
            calculator.print_wake_times(results)

        elif choice == "2":
            wake_time_str = input("\nEnter desired wake time (HH:MM in 24-hour format): ").strip()
            try:
                wake_time = datetime.strptime(wake_time_str, "%H:%M")
                results = calculator.calculate_bedtime(wake_time)
                calculator.print_bedtimes(results)
            except ValueError:
                print("❌ Invalid time format. Please use HH:MM (e.g., 07:00)")

        elif choice == "3":
            try:
                latency = int(input("\nEnter sleep latency in minutes (10-30): ").strip())
                if 10 <= latency <= 30:
                    calculator.sleep_latency = latency
                    print(f"✓ Sleep latency set to {latency} minutes")
                else:
                    print("❌ Please enter a value between 10 and 30")
            except ValueError:
                print("❌ Invalid input. Please enter a number.")

        elif choice == "4":
            print("\n👋 Sleep well!")
            break

        else:
            print("❌ Invalid choice. Please enter 1-4.")


def main():
    """Main function with command-line interface"""
    import argparse

    parser = argparse.ArgumentParser(
        description="Sleep Cycle Calculator - Calculate optimal sleep and wake times",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Interactive mode
  python sleep_calculator.py

  # Calculate wake times if sleeping now
  python sleep_calculator.py --now

  # Calculate bedtime for 7:00 AM wake time
  python sleep_calculator.py --wake 07:00

  # Adjust sleep latency (time to fall asleep)
  python sleep_calculator.py --now --latency 20
        """
    )

    parser.add_argument('--now', action='store_true',
                        help='Calculate wake times if you sleep now')
    parser.add_argument('--wake', type=str, metavar='HH:MM',
                        help='Calculate bedtime for a specific wake time (24-hour format)')
    parser.add_argument('--latency', type=int, default=15, metavar='MINUTES',
                        help='Sleep latency in minutes (default: 15)')
    parser.add_argument('--timezone', type=str, default='IST', metavar='TZ',
                        help='Timezone (default: IST)')

    args = parser.parse_args()

    calculator = SleepCycleCalculator(sleep_latency=args.latency)

    # If no specific arguments, run interactive mode
    if not args.now and not args.wake:
        interactive_mode()
    else:
        if args.now:
            results = calculator.calculate_wake_times(timezone_str=args.timezone)
            calculator.print_wake_times(results)

        if args.wake:
            try:
                wake_time = datetime.strptime(args.wake, "%H:%M")
                results = calculator.calculate_bedtime(wake_time, timezone_str=args.timezone)
                calculator.print_bedtimes(results)
            except ValueError:
                print(f"❌ Invalid time format: {args.wake}")
                print("   Please use HH:MM format (e.g., 07:00)")
                sys.exit(1)


if __name__ == "__main__":
    main()
