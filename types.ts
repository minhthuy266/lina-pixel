
export type MoodType = 'RAD' | 'GOOD' | 'MEH' | 'BAD' | 'AWFUL' | 'NONE';
export type PeriodFlow = 'NONE' | 'LIGHT' | 'MEDIUM' | 'HEAVY';
export type TrackType = 'MOOD' | 'PERIOD' | 'STEPS' | 'WATER';

export interface MoodConfig {
  type: MoodType;
  label: string;
  color: string;
  emoji: string;
  score: number;
}

export interface Activity {
  id: string;
  name: string;
  icon: string;
  category: string;
}

export interface DayEntry {
  date: string; // ISO format YYYY-MM-DD
  mood: MoodType;
  activities: string[]; // Array of activity IDs
  note: string;
  period?: PeriodFlow;
  steps?: number;
  water?: number; // Glasses
}

export interface YearData {
  [key: string]: DayEntry;
}

export interface AIInsight {
  summary: string;
  suggestion: string;
  trend: string;
}
