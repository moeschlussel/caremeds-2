import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { Ionicons } from '@expo/vector-icons';
import { palette, spacing } from '../theme/tokens';

interface PrivacyScreenProps {
  navigation?: any;
}

export function PrivacyScreen({ navigation }: PrivacyScreenProps) {
  const handleGoBack = () => {
    if (navigation) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={palette.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
        <View style={styles.backButton} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Privacy Section */}
        <Text style={styles.sectionTitle}>PRIVACY & SECURITY</Text>

        <GlassCard title="" style={styles.card}>
          <View style={styles.placeholderContainer}>
            <Ionicons name="shield-checkmark" size={48} color={palette.gray500} />
            <Text style={styles.placeholderText}>
              Privacy and security settings coming soon.
            </Text>
          </View>
        </GlassCard>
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
    letterSpacing: 0.5,
  },
  card: {
    marginBottom: spacing.lg,
  },
  placeholderContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg * 2,
  },
  placeholderText: {
    fontSize: 16,
    color: palette.gray500,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
