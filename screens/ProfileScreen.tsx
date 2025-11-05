import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  Platform,
  Alert,
} from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { GlassButton } from '../ui/GlassButton';
import { Ionicons } from '@expo/vector-icons';
import { palette, spacing, radii } from '../theme/tokens';
import { mockUserProfile, mockUserSettings } from '../data/mockUserData';

interface ProfileScreenProps {
  navigation?: any;
}

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const [profile] = useState(mockUserProfile);
  const [wakeTime, setWakeTime] = useState(mockUserSettings.wake_time);
  const [breakfastTime, setBreakfastTime] = useState(mockUserSettings.meal_breakfast);
  const [lunchTime, setLunchTime] = useState(mockUserSettings.meal_lunch);
  const [dinnerTime, setDinnerTime] = useState(mockUserSettings.meal_dinner);
  const [sleepTime, setSleepTime] = useState(mockUserSettings.sleep_time);

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [currentTimeField, setCurrentTimeField] = useState<string>('');
  const [tempTime, setTempTime] = useState('');

  const handleGoBack = () => {
    if (navigation) {
      navigation.goBack();
    }
  };

  const openTimePicker = (field: string, currentValue: string) => {
    setCurrentTimeField(field);
    setTempTime(currentValue);
    setShowTimePicker(true);
  };

  const handleTimeConfirm = () => {
    switch (currentTimeField) {
      case 'wake':
        setWakeTime(tempTime);
        break;
      case 'breakfast':
        setBreakfastTime(tempTime);
        break;
      case 'lunch':
        setLunchTime(tempTime);
        break;
      case 'dinner':
        setDinnerTime(tempTime);
        break;
      case 'sleep':
        setSleepTime(tempTime);
        break;
    }
    setShowTimePicker(false);
  };

  const handleSave = () => {
    Alert.alert(
      'Success',
      'Schedule saved successfully!',
      [{ text: 'OK' }]
    );
  };

  const TimePickerModal = () => {
    return (
      <Modal
        visible={showTimePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTimePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Time</Text>
            <Text style={styles.timeDisplay}>{tempTime}</Text>
            <Text style={styles.helperTextModal}>
              Time picker UI - click Confirm to save
            </Text>
            <View style={styles.modalButtons}>
              <GlassButton
                label="Cancel"
                onPress={() => setShowTimePicker(false)}
                variant="secondary"
                style={{ flex: 1, marginRight: 8 }}
              />
              <GlassButton
                label="Confirm"
                onPress={handleTimeConfirm}
                variant="primary"
                style={{ flex: 1, marginLeft: 8 }}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={palette.gray900} />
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
        <GlassCard title="" style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{profile.name}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{profile.email}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Timezone</Text>
            <Text style={styles.infoValue}>{profile.tz}</Text>
          </View>
        </GlassCard>

        {/* Daily Schedule Section */}
        <Text style={styles.sectionTitle}>DAILY SCHEDULE</Text>
        <GlassCard title="" style={styles.card}>
          <Text style={styles.helperText}>
            Set your daily schedule. Medications will be automatically rescheduled if times change.
          </Text>

          <View style={{ marginTop: spacing.md }}>
            {/* Wake Time */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker('wake', wakeTime)}
            >
              <View style={styles.timeLeft}>
                <Ionicons name="sunny" size={20} color={palette.violet} />
                <Text style={styles.timeLabel}>Wake Time</Text>
              </View>
              <View style={styles.timeRight}>
                <Text style={styles.timeValue}>{wakeTime}</Text>
                <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Breakfast */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker('breakfast', breakfastTime)}
            >
              <View style={styles.timeLeft}>
                <Ionicons name="cafe" size={20} color={palette.indigo} />
                <Text style={styles.timeLabel}>Breakfast</Text>
              </View>
              <View style={styles.timeRight}>
                <Text style={styles.timeValue}>{breakfastTime}</Text>
                <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Lunch */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker('lunch', lunchTime)}
            >
              <View style={styles.timeLeft}>
                <Ionicons name="restaurant" size={20} color={palette.teal} />
                <Text style={styles.timeLabel}>Lunch</Text>
              </View>
              <View style={styles.timeRight}>
                <Text style={styles.timeValue}>{lunchTime}</Text>
                <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Dinner */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker('dinner', dinnerTime)}
            >
              <View style={styles.timeLeft}>
                <Ionicons name="pizza" size={20} color={palette.violet} />
                <Text style={styles.timeLabel}>Dinner</Text>
              </View>
              <View style={styles.timeRight}>
                <Text style={styles.timeValue}>{dinnerTime}</Text>
                <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Sleep Time */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker('sleep', sleepTime)}
            >
              <View style={styles.timeLeft}>
                <Ionicons name="moon" size={20} color={palette.indigo} />
                <Text style={styles.timeLabel}>Sleep Time</Text>
              </View>
              <View style={styles.timeRight}>
                <Text style={styles.timeValue}>{sleepTime}</Text>
                <Ionicons name="chevron-forward" size={20} color={palette.gray500} />
              </View>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Save Button */}
        <View style={{ marginTop: spacing.lg }}>
          <GlassButton
            label="Save Changes"
            onPress={handleSave}
            variant="primary"
          />
        </View>
      </ScrollView>

      {/* Time Picker Modal */}
      <TimePickerModal />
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
    paddingTop: 20,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.gray900,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.gray500,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    letterSpacing: 0.5,
  },
  card: {
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.gray700,
  },
  infoValue: {
    fontSize: 16,
    color: palette.gray900,
  },
  helperText: {
    fontSize: 14,
    color: palette.gray500,
    lineHeight: 20,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  timeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.gray900,
    marginLeft: spacing.sm,
  },
  timeRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeValue: {
    fontSize: 16,
    color: palette.violet,
    fontWeight: '600',
    marginRight: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: palette.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: palette.gray900,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  timeDisplay: {
    fontSize: 32,
    fontWeight: '700',
    color: palette.violet,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  helperTextModal: {
    fontSize: 14,
    color: palette.gray500,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});
