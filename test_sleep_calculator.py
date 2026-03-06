#!/usr/bin/env python3
"""
Unit tests for Sleep Cycle Calculator
"""

import unittest
from datetime import datetime, timedelta
from sleep_calculator import SleepCycleCalculator


class TestSleepCycleCalculator(unittest.TestCase):
    """Test cases for SleepCycleCalculator"""

    def setUp(self):
        """Set up test fixtures"""
        self.calculator = SleepCycleCalculator(sleep_latency=15)
        self.test_time = datetime.strptime("23:00", "%H:%M")

    def test_initialization(self):
        """Test calculator initialization"""
        calc = SleepCycleCalculator(sleep_latency=20)
        self.assertEqual(calc.sleep_latency, 20)
        self.assertEqual(calc.SLEEP_CYCLE_MINUTES, 90)

    def test_wake_times_calculation(self):
        """Test wake time calculations"""
        results = self.calculator.calculate_wake_times(self.test_time)

        # Should return 6 results (1-6 cycles)
        self.assertEqual(len(results), 6)

        # First cycle: 1*90 + 15 = 105 minutes = 1 hour 45 minutes
        first_result = results[0]
        self.assertEqual(first_result['cycles'], 1)
        self.assertEqual(first_result['sleep_duration'], 105)
        expected_wake = self.test_time + timedelta(minutes=105)
        self.assertEqual(first_result['wake_time'], expected_wake)

        # Fourth cycle: 4*90 + 15 = 375 minutes = 6 hours 15 minutes
        fourth_result = results[3]
        self.assertEqual(fourth_result['cycles'], 4)
        self.assertEqual(fourth_result['sleep_duration'], 375)
        expected_wake = self.test_time + timedelta(minutes=375)
        self.assertEqual(fourth_result['wake_time'], expected_wake)

    def test_bedtime_calculation(self):
        """Test bedtime calculations"""
        wake_time = datetime.strptime("07:00", "%H:%M")
        results = self.calculator.calculate_bedtime(wake_time)

        # Should return 6 results
        self.assertEqual(len(results), 6)

        # First cycle: wake_time - (1*90 + 15) = wake_time - 105
        first_result = results[0]
        expected_bedtime = wake_time - timedelta(minutes=105)
        self.assertEqual(first_result['bedtime'], expected_bedtime)
        self.assertEqual(first_result['wake_time'], wake_time)

        # Fourth cycle: wake_time - (4*90 + 15) = wake_time - 375
        fourth_result = results[3]
        expected_bedtime = wake_time - timedelta(minutes=375)
        self.assertEqual(fourth_result['bedtime'], expected_bedtime)

    def test_format_time(self):
        """Test time formatting"""
        test_datetime = datetime.strptime("07:30", "%H:%M")
        formatted = self.calculator.format_time(test_datetime)
        self.assertEqual(formatted, "07:30")

    def test_format_duration(self):
        """Test duration formatting"""
        # 90 minutes = 1h 30m
        formatted = self.calculator.format_duration(90)
        self.assertEqual(formatted, "1h 30m")

        # 105 minutes = 1h 45m
        formatted = self.calculator.format_duration(105)
        self.assertEqual(formatted, "1h 45m")

        # 375 minutes = 6h 15m
        formatted = self.calculator.format_duration(375)
        self.assertEqual(formatted, "6h 15m")

    def test_sleep_latency_adjustment(self):
        """Test calculations with different sleep latencies"""
        calc_10 = SleepCycleCalculator(sleep_latency=10)
        calc_20 = SleepCycleCalculator(sleep_latency=20)

        results_10 = calc_10.calculate_wake_times(self.test_time)
        results_20 = calc_20.calculate_wake_times(self.test_time)

        # Same cycle but different total sleep times
        diff = results_20[0]['sleep_duration'] - results_10[0]['sleep_duration']
        self.assertEqual(diff, 10)

        # Wake times should differ by the latency difference
        wake_diff = results_20[0]['wake_time'] - results_10[0]['wake_time']
        self.assertEqual(wake_diff.total_seconds(), 600)  # 10 minutes

    def test_max_cycles(self):
        """Test maximum cycles returned"""
        results = self.calculator.calculate_wake_times()
        self.assertEqual(len(results), self.calculator.MAX_CYCLES)
        self.assertEqual(results[-1]['cycles'], 6)

    def test_timezone_tracking(self):
        """Test timezone is included in results"""
        results = self.calculator.calculate_wake_times(timezone_str="IST")
        self.assertEqual(results[0]['timezone'], "IST")

        results = self.calculator.calculate_bedtime(
            datetime.strptime("07:00", "%H:%M"),
            timezone_str="EST"
        )
        self.assertEqual(results[0]['timezone'], "EST")

    def test_realistic_scenario_wake_at_7am(self):
        """Test realistic scenario: wake at 7 AM for 4 cycles"""
        wake_time = datetime.strptime("07:00", "%H:%M")
        results = self.calculator.calculate_bedtime(wake_time)

        # For 4 cycles with 15 min latency: 7:00 AM - 375 min = 00:45
        # (when crossing midnight, datetime adds a day, so 00:45 next day is actually yesterday 23:45)
        four_cycle = results[3]
        self.assertEqual(four_cycle['cycles'], 4)
        # Compare time portion only
        expected_bedtime = datetime.strptime("00:45", "%H:%M")
        self.assertEqual(four_cycle['bedtime'].time(), expected_bedtime.time())

    def test_realistic_scenario_sleep_now(self):
        """Test realistic scenario: sleep at 11 PM"""
        sleep_time = datetime.strptime("23:00", "%H:%M")
        results = self.calculator.calculate_wake_times(sleep_time)

        # For 4 cycles with 15 min latency: 11:00 PM + 375 min = 5:15 AM next day
        four_cycle = results[3]
        self.assertEqual(four_cycle['cycles'], 4)
        expected_wake = datetime.strptime("05:15", "%H:%M")
        # Compare time portion only (handles day wrapping)
        self.assertEqual(four_cycle['wake_time'].time(), expected_wake.time())

    def test_single_cycle_nap(self):
        """Test single cycle nap calculation"""
        nap_time = datetime.strptime("14:00", "%H:%M")
        results = self.calculator.calculate_wake_times(nap_time)

        # 1 cycle nap: 14:00 + 105 min = 15:45
        first_cycle = results[0]
        self.assertEqual(first_cycle['cycles'], 1)
        expected_wake = datetime.strptime("15:45", "%H:%M")
        self.assertEqual(first_cycle['wake_time'], expected_wake)


class TestSleepScienceConcepts(unittest.TestCase):
    """Test sleep science concepts"""

    def test_sleep_cycle_duration(self):
        """Verify standard sleep cycle duration"""
        calculator = SleepCycleCalculator()
        self.assertEqual(calculator.SLEEP_CYCLE_MINUTES, 90)

    def test_realistic_sleep_latency_range(self):
        """Test realistic sleep latency values"""
        # Most people take 10-20 minutes to fall asleep
        calc_min = SleepCycleCalculator(sleep_latency=10)
        calc_max = SleepCycleCalculator(sleep_latency=20)

        self.assertEqual(calc_min.sleep_latency, 10)
        self.assertEqual(calc_max.sleep_latency, 20)

    def test_recommended_sleep_cycles(self):
        """Test recommended sleep cycle counts"""
        calculator = SleepCycleCalculator()
        # 4-6 cycles (6-9 hours) is recommended
        self.assertGreaterEqual(calculator.MAX_CYCLES, 4)


if __name__ == '__main__':
    unittest.main()
