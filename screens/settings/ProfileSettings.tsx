import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Platform,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { ArrowLeft, Clock, Save } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { GlassCard } from '../../ui/GlassCard';
import { GlassButton } from '../../ui/GlassButton';
import { palette, spacing } from '../../theme/tokens';
import { useUserStore } from '../../stores/useUserStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { syncService } from '../../services/syncService';

interface ProfileSettingsProps {
  navigation: any;
}

export function ProfileSettings({ navigation }: ProfileSettingsProps) {
  const { profile } = useUserStore();
  const { settings, setSettings } = useSettingsStore();

  // Time state
  const [wakeTime, setWakeTime] = useState(settings.wake_time);
  const [breakfastTime, setBreakfastTime] = useState(settings.meal_breakfast);
  const [lunchTime, setLunchTime] = useState(settings.meal_lunch);
  const [dinnerTime, setDinnerTime] = useState(settings.meal_dinner);
  const [sleepTime, setSleepTime] = useState(settings.sleep_time);

  // UI state
  const [isValidating, setIsValidating] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [currentTimeField, setCurrentTimeField] = useState<
    'wake' | 'breakfast' | 'lunch' | 'dinner' | 'sleep' | null
  >(null);
  const [tempTime, setTempTime] = useState(new Date());

  const handleTimePress = (
    field: 'wake' | 'breakfast' | 'lunch' | 'dinner' | 'sleep',
    currentValue: string
  ) => {
    setCurrentTimeField(field);
    // Parse HH:MM to Date
    const [hours, minutes] = currentValue.split(':');
    const date = new Date();
    date.setHours(parseInt(hours, 10));
    date.setMinutes(parseInt(minutes, 10));
    setTempTime(date);
    setShowTimePicker(true);
  };

  const handleTimeConfirm = () => {
    const timeString = `${tempTime.getHours().toString().padStart(2, '0')}:${tempTime
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    switch (currentTimeField) {
      case 'wake':
        setWakeTime(timeString);
        break;
      case 'breakfast':
        setBreakfastTime(timeString);
        break;
      case 'lunch':
        setLunchTime(timeString);
        break;
      case 'dinner':
        setDinnerTime(timeString);
        break;
      case 'sleep':
        setSleepTime(timeString);
        break;
    }

    setShowTimePicker(false);
    setCurrentTimeField(null);
  };

  const handleTimeCancel = () => {
    setShowTimePicker(false);
    setCurrentTimeField(null);
  };

  const handleSave = async () => {
    // Check if any changes were made
    if (
      wakeTime === settings.wake_time &&
      breakfastTime === settings.meal_breakfast &&
      lunchTime === settings.meal_lunch &&
      dinnerTime === settings.meal_dinner &&
      sleepTime === settings.sleep_time
    ) {
      Alert.alert('No Changes', 'No schedule changes detected');
      return;
    }

    setIsValidating(true);

    try {
      // Save settings
      const updatedSettings = {
        wake_time: wakeTime,
        meal_breakfast: breakfastTime,
        meal_lunch: lunchTime,
        meal_dinner: dinnerTime,
        sleep_time: sleepTime,
      };

      await syncService.upsertSettings(updatedSettings);
      setSettings(updatedSettings);

      Alert.alert('Success', 'Schedule updated successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save settings');
    } finally {
      setIsValidating(false);
    }
  };

  const TimeRow = ({
    icon: Icon,
    label,
    value,
    onPress,
  }: {
    icon: any;
    label: string;
    value: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity onPress={onPress} style={styles.timeRow}>
      <View style={styles.timeRowLeft}>
        <Icon size={20} color={palette.violet} strokeWidth={2} />
        <Text style={styles.timeRowLabel}>{label}</Text>
      </View>
      <Text style={styles.timeRowValue}>{value}</Text>
    </TouchableOpacity>
  );

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color={palette.gray900} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile & Schedule</Text>
        <View style={styles.backButton} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Info Section */}
        <Text style={styles.sectionTitle}>USER INFO</Text>
        <GlassCard style={styles.cardSpacer}>
          <InfoRow label="Name" value={profile.name} />
          <View style={styles.divider} />
          <InfoRow label="Email" value={profile.email} />
          <View style={styles.divider} />
          <InfoRow label="Timezone" value={profile.tz} />
        </GlassCard>

        {/* Daily Schedule Section */}
        <Text style={styles.sectionTitle}>DAILY SCHEDULE</Text>
        <GlassCard style={styles.cardSpacer}>
          <Text style={styles.helperText}>
            Adjust your daily schedule. Medication times will be automatically rescheduled based on
            these settings.
          </Text>
          <View style={styles.timesContainer}>
            <TimeRow
              icon={Clock}
              label="Wake Time"
              value={wakeTime}
              onPress={() => handleTimePress('wake', wakeTime)}
            />
            <View style={styles.divider} />
            <TimeRow
              icon={Clock}
              label="Breakfast"
              value={breakfastTime}
              onPress={() => handleTimePress('breakfast', breakfastTime)}
            />
            <View style={styles.divider} />
            <TimeRow
              icon={Clock}
              label="Lunch"
              value={lunchTime}
              onPress={() => handleTimePress('lunch', lunchTime)}
            />
            <View style={styles.divider} />
            <TimeRow
              icon={Clock}
              label="Dinner"
              value={dinnerTime}
              onPress={() => handleTimePress('dinner', dinnerTime)}
            />
            <View style={styles.divider} />
            <TimeRow
              icon={Clock}
              label="Sleep Time"
              value={sleepTime}
              onPress={() => handleTimePress('sleep', sleepTime)}
            />
          </View>
        </GlassCard>

        {/* Save Button */}
        <View style={styles.saveButtonContainer}>
          <GlassButton
            label={isValidating ? 'Saving...' : 'Save Changes'}
            onPress={handleSave}
            variant="primary"
            disabled={isValidating}
          />
        </View>
      </ScrollView>

      {/* Time Picker Modal */}
      {showTimePicker && (
        <Modal transparent animationType="fade" visible={showTimePicker} onRequestClose={handleTimeCancel}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Time</Text>
              {Platform.OS === 'web' ? (
                <input
                  type="time"
                  value={`${tempTime.getHours().toString().padStart(2, '0')}:${tempTime
                    .getMinutes()
                    .toString()
                    .padStart(2, '0')}`}
                  onChange={(e) => {
                    const [hours, minutes] = e.target.value.split(':');
                    const newDate = new Date();
                    newDate.setHours(parseInt(hours, 10));
                    newDate.setMinutes(parseInt(minutes, 10));
                    setTempTime(newDate);
                  }}
                  style={{
                    fontSize: 18,
                    padding: 12,
                    borderRadius: 8,
                    border: '1px solid #ddd',
                    marginVertical: 20,
                  }}
                />
              ) : (
                <DateTimePicker
                  value={tempTime}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(event, selectedDate) => {
                    if (selectedDate) {
                      setTempTime(selectedDate);
                    }
                  }}
                  style={styles.timePicker}
                />
              )}
              <View style={styles.modalButtons}>
                <TouchableOpacity onPress={handleTimeCancel} style={styles.modalButton}>
                  <Text style={styles.modalButtonTextCancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleTimeConfirm} style={styles.modalButton}>
                  <Text style={styles.modalButtonTextConfirm}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 16,
    color: palette.gray700,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.gray900,
  },
  divider: {
    height: 1,
    backgroundColor: `${palette.gray500}20`,
  },
  helperText: {
    fontSize: 14,
    color: palette.gray500,
    lineHeight: 20,
    marginBottom: 16,
  },
  timesContainer: {
    gap: 0,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  timeRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timeRowLabel: {
    fontSize: 16,
    color: palette.gray700,
  },
  timeRowValue: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.violet,
  },
  saveButtonContainer: {
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: palette.white,
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.gray900,
    marginBottom: 16,
    textAlign: 'center',
  },
  timePicker: {
    marginVertical: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  modalButtonTextCancel: {
    fontSize: 16,
    color: palette.gray500,
    fontWeight: '600',
  },
  modalButtonTextConfirm: {
    fontSize: 16,
    color: palette.violet,
    fontWeight: '600',
  },
});
