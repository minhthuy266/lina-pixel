
import { MoodConfig, Activity, PeriodFlow } from './types';

export const MOODS: MoodConfig[] = [
  { type: 'RAD', label: 'Rad', color: 'bg-emerald-500', emoji: '🤩', score: 5 },
  { type: 'GOOD', label: 'Good', color: 'bg-green-400', emoji: '😊', score: 4 },
  { type: 'MEH', label: 'Meh', color: 'bg-yellow-400', emoji: '😐', score: 3 },
  { type: 'BAD', label: 'Bad', color: 'bg-orange-400', emoji: '😔', score: 2 },
  { type: 'AWFUL', label: 'Awful', color: 'bg-red-500', emoji: '😫', score: 1 },
];

export const PERIOD_FLOWS: { type: PeriodFlow, label: string, color: string }[] = [
  { type: 'LIGHT', label: 'Light', color: 'bg-pink-300' },
  { type: 'MEDIUM', label: 'Medium', color: 'bg-pink-500' },
  { type: 'HEAVY', label: 'Heavy', color: 'bg-rose-700' },
];

export const ACTIVITIES: Activity[] = [
  { id: 'work', name: 'Work', icon: 'fa-briefcase', category: 'Productivity' },
  { id: 'school', name: 'School', icon: 'fa-graduation-cap', category: 'Productivity' },
  { id: 'gym', name: 'Exercise', icon: 'fa-dumbbell', category: 'Health' },
  { id: 'run', name: 'Running', icon: 'fa-person-running', category: 'Health' },
  { id: 'read', name: 'Reading', icon: 'fa-book-open', category: 'Hobbies' },
  { id: 'game', name: 'Gaming', icon: 'fa-gamepad', category: 'Hobbies' },
  { id: 'movie', name: 'Movie', icon: 'fa-film', category: 'Leisure' },
  { id: 'date', name: 'Date', icon: 'fa-heart', category: 'Social' },
  { id: 'friends', name: 'Friends', icon: 'fa-users', category: 'Social' },
  { id: 'family', name: 'Family', icon: 'fa-house-user', category: 'Social' },
  { id: 'clean', name: 'Cleaning', icon: 'fa-broom', category: 'Chores' },
  { id: 'cook', name: 'Cooking', icon: 'fa-utensils', category: 'Chores' },
  { id: 'sleep', name: 'Good Sleep', icon: 'fa-bed', category: 'Health' },
  { id: 'travel', name: 'Travel', icon: 'fa-plane', category: 'Leisure' },
];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
