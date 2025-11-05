import { create } from 'zustand';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  tz: string;
}

interface UserStore {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  clearProfile: () => void;
}

const defaultProfile: UserProfile = {
  id: "user-123",
  name: "Jane Doe",
  email: "jane@example.com",
  tz: "America/New_York"
};

export const useUserStore = create<UserStore>((set) => ({
  profile: defaultProfile,
  setProfile: (profile) => set({ profile }),
  clearProfile: () => set({ profile: defaultProfile }),
}));
