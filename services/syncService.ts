// Mock sync service for settings
interface Settings {
  id?: string;
  user_id?: string;
  wake_time?: string;
  sleep_time?: string;
  meal_breakfast?: string;
  meal_lunch?: string;
  meal_dinner?: string;
  refill_reminder_days?: number;
  quiet_hours_start?: string | null;
  quiet_hours_end?: string | null;
}

export const syncService = {
  upsertSettings: async (settings: Settings) => {
    // Mock save - in production this would call Supabase
    console.log('Saving settings:', settings);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return { success: true, data: settings };
  },
};
