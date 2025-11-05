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
import { palette } from '../../theme/tokens';

interface PrivacySettingsProps {
  navigation: any;
}

export function PrivacySettings({ navigation }: PrivacySettingsProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color={palette.gray900} strokeWidth={2} />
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
        <GlassCard style={styles.cardSpacer}>
          <Text style={styles.helperText}>Privacy and security settings coming soon.</Text>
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
  },
});
