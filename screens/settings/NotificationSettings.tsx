import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { GlassCard } from '../../ui/GlassCard';
import { DynamicButtonGroup, ButtonOption } from '../../ui/DynamicButtonGroup';
import { palette } from '../../theme/tokens';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { syncService } from '../../services/syncService';

interface NotificationSettingsProps {
  navigation: any;
}

export function NotificationSettings({ navigation }: NotificationSettingsProps) {
  const { settings, setSettings } = useSettingsStore();

  const refillOptions: ButtonOption[] = [
    { value: '3', label: '3 days' },
    { value: '7', label: '7 days' },
    { value: '14', label: '14 days' },
    { value: 'other', label: 'Other' },
  ];

  const handleRefillReminderChange = async (value: string) => {
    const daysValue = value === 'other' ? 14 : parseInt(value, 10);

    try {
      const updatedSettings = { refill_reminder_days: daysValue };
      await syncService.upsertSettings(updatedSettings);
      setSettings(updatedSettings);
    } catch (error) {
      console.error('Failed to update refill reminder:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color={palette.gray900} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.backButton} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <GlassCard title="REFILL REMINDERS" style={styles.cardSpacer}>
          <Text style={styles.helperText}>
            Get reminded to refill your medications before they run out
          </Text>
          <DynamicButtonGroup
            options={refillOptions}
            selectedValues={new Set([settings.refill_reminder_days.toString()])}
            onSelect={handleRefillReminderChange}
            columns={2}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingBottom: 20,
    backgroundColor: palette.bg0,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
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
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.gray500,
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  helperText: {
    fontSize: 14,
    color: palette.gray500,
    lineHeight: 20,
    marginBottom: 16,
  },
  versionText: {
    fontSize: 14,
    color: palette.gray500,
    textAlign: 'center',
    marginTop: 20,
  },
});
