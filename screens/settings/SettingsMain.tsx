import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { User, Bell, Shield, LogOut } from 'lucide-react-native';
import { GlassCard } from '../../ui/GlassCard';
import { palette, spacing } from '../../theme/tokens';
import { useUserStore } from '../../stores/useUserStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { authService } from '../../services/authService';

interface SettingsMainProps {
  navigation: any;
}

export function SettingsMain({ navigation }: SettingsMainProps) {
  const { profile } = useUserStore();
  const { clearSettings } = useSettingsStore();
  const { clearProfile } = useUserStore();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await authService.signOut();
              clearSettings();
              clearProfile();
              Alert.alert('Success', 'Signed out successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  const OptionCard = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    isDestructive = false,
  }: {
    icon: any;
    title: string;
    subtitle: string;
    onPress: () => void;
    isDestructive?: boolean;
  }) => (
    <TouchableOpacity onPress={onPress} style={styles.optionCard}>
      <View style={styles.optionLeft}>
        <View style={[styles.iconContainer, isDestructive && styles.iconContainerDestructive]}>
          <Icon size={20} color={isDestructive ? palette.red : palette.violet} strokeWidth={2} />
        </View>
        <View style={styles.optionText}>
          <Text style={[styles.optionTitle, isDestructive && styles.optionTitleDestructive]}>
            {title}
          </Text>
          <Text style={styles.optionSubtitle}>{subtitle}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.fixedHeader}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <GlassCard style={styles.cardSpacer}>
          <View style={styles.profileCard}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{profile.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileEmail}>{profile.email}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <GlassCard style={styles.cardSpacer}>
          <OptionCard
            icon={User}
            title="Profile"
            subtitle={profile.name}
            onPress={() => navigation.navigate('ProfileSettings')}
          />
          <View style={styles.divider} />
          <OptionCard
            icon={Bell}
            title="Notifications"
            subtitle="Manage your reminders"
            onPress={() => navigation.navigate('NotificationSettings')}
          />
          <View style={styles.divider} />
          <OptionCard
            icon={Shield}
            title="Privacy & Security"
            subtitle="Manage your data"
            onPress={() => navigation.navigate('PrivacySettings')}
          />
        </GlassCard>

        {/* Account Section */}
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <GlassCard style={styles.cardSpacer}>
          <OptionCard
            icon={LogOut}
            title="Sign Out"
            subtitle="Sign out of your account"
            onPress={handleSignOut}
            isDestructive
          />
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
  fixedHeader: {
    backgroundColor: palette.bg0,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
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
  cardSpacer: {
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: palette.violet,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: palette.white,
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.gray900,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: palette.gray500,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.gray500,
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${palette.violet}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerDestructive: {
    backgroundColor: `${palette.red || '#EF4444'}15`,
  },
  optionText: {
    marginLeft: 12,
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.gray900,
    marginBottom: 2,
  },
  optionTitleDestructive: {
    color: palette.red || '#EF4444',
  },
  optionSubtitle: {
    fontSize: 14,
    color: palette.gray500,
  },
  divider: {
    height: 1,
    backgroundColor: `${palette.gray500}20`,
    marginVertical: 8,
  },
  versionText: {
    fontSize: 14,
    color: palette.gray500,
    textAlign: 'center',
    marginTop: 20,
  },
});
