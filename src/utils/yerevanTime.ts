import type { DayKey } from '../schedule';

/**
 * Returns the current weekday key and open/closed status in Yerevan time (Asia/Yerevan).
 * Opening hours: Mon–Sat 07:00–23:00, Sun 08:00–22:00.
 */
export function getYerevanStatus(date: Date = new Date()): {
  dayKey: DayKey;
  isOpen: boolean;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Yerevan',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayRaw = parts.find((p) => p.type === 'weekday')?.value.toLowerCase() ?? 'mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minuteRaw = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const weekdayMap: Record<string, DayKey> = {
    mon: 'mon',
    tue: 'tue',
    wed: 'wed',
    thu: 'thu',
    fri: 'fri',
    sat: 'sat',
    sun: 'sun',
  };

  const dayKey: DayKey = weekdayMap[weekdayRaw] ?? 'mon';
  const normalizedHour = hourRaw === 24 ? 0 : hourRaw;
  const minutesSinceMidnight = normalizedHour * 60 + minuteRaw;

  const isSunday = dayKey === 'sun';
  const openMinutes = isSunday ? 8 * 60 : 7 * 60;
  const closeMinutes = isSunday ? 22 * 60 : 23 * 60;

  return {
    dayKey,
    isOpen: minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes,
  };
}
