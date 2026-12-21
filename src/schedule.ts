export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type ClassKey =
  | 'pilates'
  | 'hathaYoga'
  | 'antigravityYoga'
  | 'stretching'
  | 'fullBody'
  | 'totalBody'
  | 'k1Kickbox'
  | 'boxing'
  | 'zumba';

export type ClassCategoryKey =
  | 'yoga'
  | 'pilates'
  | 'strength'
  | 'combat'
  | 'dance'
  | 'stretching';

export type TrainerKey = 'emilia' | 'armine' | 'armen' | 'vard' | 'karo' | 'mari';

export interface ScheduleEntry {
  id: string;
  day: DayKey;
  time: string;
  classKey: ClassKey;
  trainerKey: TrainerKey;
}

export const DAY_ORDER: readonly DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const CLASS_CATEGORY_ORDER: readonly ClassCategoryKey[] = [
  'yoga',
  'pilates',
  'strength',
  'combat',
  'dance',
  'stretching',
];

export const CLASS_CATEGORY_MAP: Record<ClassKey, ClassCategoryKey> = {
  hathaYoga: 'yoga',
  antigravityYoga: 'yoga',
  pilates: 'pilates',
  fullBody: 'strength',
  totalBody: 'strength',
  k1Kickbox: 'combat',
  boxing: 'combat',
  zumba: 'dance',
  stretching: 'stretching',
};

export const CLASS_SCHEDULE: readonly ScheduleEntry[] = [
  // Monday
  { id: 'mon-1', day: 'mon', time: '12:20–13:10', classKey: 'pilates', trainerKey: 'emilia' },
  { id: 'mon-2', day: 'mon', time: '18:30–19:20', classKey: 'hathaYoga', trainerKey: 'armine' },
  { id: 'mon-3', day: 'mon', time: '19:30–20:20', classKey: 'hathaYoga', trainerKey: 'armine' },
  { id: 'mon-4', day: 'mon', time: '20:40–21:30', classKey: 'k1Kickbox', trainerKey: 'armen' },

  // Tuesday
  { id: 'tue-1', day: 'tue', time: '09:00–09:50', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'tue-2', day: 'tue', time: '11:00–11:50', classKey: 'pilates', trainerKey: 'emilia' },
  { id: 'tue-3', day: 'tue', time: '13:00–13:50', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'tue-4', day: 'tue', time: '18:30–19:20', classKey: 'fullBody', trainerKey: 'vard' },
  { id: 'tue-5', day: 'tue', time: '19:30–20:20', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'tue-6', day: 'tue', time: '20:30–21:20', classKey: 'k1Kickbox', trainerKey: 'armen' },

  // Wednesday
  { id: 'wed-1', day: 'wed', time: '13:30–14:20', classKey: 'fullBody', trainerKey: 'vard' },
  { id: 'wed-2', day: 'wed', time: '14:30–15:20', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'wed-3', day: 'wed', time: '18:30–19:20', classKey: 'boxing', trainerKey: 'karo' },
  { id: 'wed-4', day: 'wed', time: '19:30–20:20', classKey: 'totalBody', trainerKey: 'mari' },
  { id: 'wed-5', day: 'wed', time: '20:40–21:30', classKey: 'k1Kickbox', trainerKey: 'armen' },

  // Thursday
  { id: 'thu-1', day: 'thu', time: '09:00–09:50', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'thu-2', day: 'thu', time: '11:00–11:50', classKey: 'pilates', trainerKey: 'emilia' },
  { id: 'thu-3', day: 'thu', time: '13:00–13:50', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'thu-4', day: 'thu', time: '18:30–19:20', classKey: 'antigravityYoga', trainerKey: 'armine' },
  { id: 'thu-5', day: 'thu', time: '19:30–20:20', classKey: 'antigravityYoga', trainerKey: 'armine' },
  { id: 'thu-6', day: 'thu', time: '20:40–21:30', classKey: 'k1Kickbox', trainerKey: 'armen' },

  // Friday
  { id: 'fri-1', day: 'fri', time: '13:30–14:20', classKey: 'antigravityYoga', trainerKey: 'armine' },
  { id: 'fri-2', day: 'fri', time: '18:30–19:20', classKey: 'pilates', trainerKey: 'emilia' },
  { id: 'fri-3', day: 'fri', time: '19:30–20:20', classKey: 'zumba', trainerKey: 'mari' },
  { id: 'fri-4', day: 'fri', time: '20:40–21:30', classKey: 'k1Kickbox', trainerKey: 'armen' },

  // Saturday
  { id: 'sat-1', day: 'sat', time: '13:00–13:50', classKey: 'fullBody', trainerKey: 'vard' },
  { id: 'sat-2', day: 'sat', time: '14:10–15:00', classKey: 'stretching', trainerKey: 'vard' },
  { id: 'sat-3', day: 'sat', time: '15:10–16:00', classKey: 'fullBody', trainerKey: 'vard' },
];

export const GROUP_TRAINERS: readonly TrainerKey[] = [
  'vard',
  'armine',
  'emilia',
  'armen',
  'karo',
  'mari',
];

export function getClassesForTrainer(trainerKey: TrainerKey): ClassKey[] {
  const seen = new Set<ClassKey>();
  for (const entry of CLASS_SCHEDULE) {
    if (entry.trainerKey === trainerKey) {
      seen.add(entry.classKey);
    }
  }
  return Array.from(seen);
}
