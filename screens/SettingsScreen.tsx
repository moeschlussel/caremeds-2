import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { Ionicons } from '@expo/vector-icons';
import { palette, spacing } from '../theme/tokens';
import { mockUserProfile } from '../data/mockUserData';

interface SettingsScreenProps {
  navigation?: any;
}

export function SettingsScreen({ navigation }: SettingsScreenProps) {
  const [profile] = useState(mockUserProfile);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Signed Out', 'You have been signed out successfully');
          },
        },
      ]
    );
  };

  const navigateToProfile = () => {
    if (navigation) {
      navigation.navigate('Profile');
    } else {
      Alert.alert('Profile', 'Navigate to Profile screen');
    }
  };

  const navigateToNotifications = () => {
    if (navigation) {
      navigation.navigate('Notifications');
    } else {
      Alert.alert('Notifications', 'Navigate to Notifications screen');
    }
  };

  const navigateToPrivacy = () => {
    if (navigation) {
      navigation.navigate('Privacy');
    } else {
      Alert.alert('Privacy', 'Navigate to Privacy & Security screen');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <GlassCard title="" style={styles.profileCard}>
          <View style={styles.profileContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {profile.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileEmail}>{profile.email}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>PREFERENCES</Text>

        <GlassCard title="" style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={navigateToProfile}
          >
            <View style={styles.optionLeft}>
              <View style={[styles.iconContainer, { backgroundColor: palette.violet }]}>
                <Ionicons name="person" size={20} color={palette.white} />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Profile</Text>
                <Text style={styles.optionSubtitle}>{profile.name}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionRow}
            onPress={navigateToNotifications}
          >
            <View style={styles.optionLeft}>
              <View style={[styles.iconContainer, { backgroundColor: palette.indigo }]}>
                <Ionicons name="notifications" size={20} color={palette.white} />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Notifications</Text>
                <Text style={styles.optionSubtitle}>Manage your reminders</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.optionRow}
            onPress={navigateToPrivacy}
          >
            <View style={styles.optionLeft}>
              <View style={[styles.iconContainer, { backgroundColor: palette.teal }]}>
                <Ionicons name="shield-checkmark" size={20} color={palette.white} />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Privacy & Security</Text>
                <Text style={styles.optionSubtitle}>Manage your data</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
          </TouchableOpacity>
        </GlassCard>

        {/* Account Section */}
        <Text style={styles.sectionTitle}>ACCOUNT</Text>

        <GlassCard title="" style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={handleSignOut}
          >
            <View style={styles.optionLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#EF4444' }]}>
                <Ionicons name="log-out" size={20} color={palette.white} />
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={[styles.optionTitle, { color: '#EF4444' }]}>Sign Out</Text>
              </View>
            </View>
          </TouchableOpacity>
        </GlassCard>

        {/* Version Footer */}
        <Text style={styles.versionText}>CareMeds v2.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg0,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: palette.gray900,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  profileCard: {
    marginBottom: spacing.lg,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: palette.violet,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: palette.white,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.gray900,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 16,
    color: palette.gray500,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.gray500,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    letterSpacing: 0.5,
  },
  optionsCard: {
    marginBottom: spacing.md,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.gray900,
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    color: palette.gray500,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginVertical: spacing.sm / 2,
  },
  versionText: {
    fontSize: 14,
    color: palette.gray500,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
