// Mock authentication service
export const authService = {
  signOut: async () => {
    // Mock sign out - in production this would call Supabase auth.signOut()
    console.log('Signing out...');
    return { success: true };
  },
};
