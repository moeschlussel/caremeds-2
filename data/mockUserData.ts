// Mock user and settings data

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  tz: string;
}

export interface UserSettings {
  id: string;
  user_id: string;
  wake_time: string;
  sleep_time: string;
  meal_breakfast: string;
  meal_lunch: string;
  meal_dinner: string;
  refill_reminder_days: number;
  quiet_hours_start: string | null;
  quiet_hours_end: string | null;
}

// Mock data
export const mockUserProfile: UserProfile = {
  id: 'user-123',
  name: 'Jane Doe',
  email: 'jane@example.com',
  tz: 'America/New_York',
};

export const mockUserSettings: UserSettings = {
  id: 'settings-123',
  user_id: 'user-123',
  wake_time: '06:30',
  sleep_time: '22:30',
  meal_breakfast: '07:30',
  meal_lunch: '12:00',
  meal_dinner: '18:00',
  refill_reminder_days: 7,
  quiet_hours_start: null,
  quiet_hours_end: null,
};
