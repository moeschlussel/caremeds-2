import { create } from 'zustand';

interface Settings {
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

interface SettingsStore {
  settings: Settings;
  setSettings: (settings: Partial<Settings>) => void;
  clearSettings: () => void;
}

const defaultSettings: Settings = {
  id: "settings-123",
  user_id: "user-123",
  wake_time: "06:30",
  sleep_time: "22:30",
  meal_breakfast: "07:30",
  meal_lunch: "12:00",
  meal_dinner: "18:00",
  refill_reminder_days: 7,
  quiet_hours_start: null,
  quiet_hours_end: null
};

export const useSettingsStore = create<SettingsStore>((set) => ({
  settings: defaultSettings,
  setSettings: (newSettings) =>
    set((state) => ({
      settings: { ...state.settings, ...newSettings }
    })),
  clearSettings: () => set({ settings: defaultSettings }),
}));
