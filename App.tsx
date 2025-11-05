import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import { GlassCard } from './ui/GlassCard';
import { GlassIconButton } from './ui/GlassIconButton';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

// Colors matching the screenshot
const colors = {
  primary: '#8B5CF6', // Purple
  primaryLight: '#A78BFA',
  background: '#F5F3FF', // Light purple background
  white: '#FFFFFF',
  text: '#1F2937',
  textLight: '#6B7280',
  cardShadow: '#00000010',
};

// Add Medication Screen Component
function AddMedicationScreen() {
  const [activeTab, setActiveTab] = useState('Search');
  const [searchText, setSearchText] = useState('Meloxicam');
  const [genericName, setGenericName] = useState('Meloxicam');
  const [brandName, setBrandName] = useState('');

  const tabs = ['Search', 'Scan', 'Manual'];

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.fixedHeader}>
        <Text style={styles.headerTitle}>Add Medication</Text>
        {/* Navigation Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.tabActive,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Scrollable Middle Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Medications Card */}
        <GlassCard
          title="Search Medications"
          description="Enter the medication name, brand, or medical name"
          style={styles.cardSpacer}
        >
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Enter medication name"
              placeholderTextColor={colors.textLight}
            />
            <GlassIconButton onPress={() => {}} style={styles.searchButton}>
              <Ionicons name="search" size={24} color={colors.white} />
            </GlassIconButton>
          </View>
        </GlassCard>

        {/* Medication Information Card */}
        <GlassCard title="Medication Information" style={styles.cardSpacer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Generic Name</Text>
            <TextInput
              style={styles.input}
              value={genericName}
              onChangeText={setGenericName}
              placeholderTextColor={colors.textLight}
              editable={false}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Brand Name (Optional)</Text>
            <TextInput
              style={styles.input}
              value={brandName}
              onChangeText={setBrandName}
              placeholder="Enter brand name"
              placeholderTextColor={colors.textLight}
            />
          </View>
        </GlassCard>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.clearButton]}
            onPress={() => {
              setSearchText('');
              setGenericName('');
              setBrandName('');
            }}
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.saveButton]}
            onPress={() => {
              // Handle save medication
            }}
          >
            <Text style={styles.saveButtonText}>Save Medication</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Placeholder screens for other tabs
function HomeScreen() {
  return (
    <View style={styles.placeholderScreen}>
      <Text style={styles.placeholderText}>Home Screen</Text>
    </View>
  );
}

function MedicationsScreen() {
  return (
    <View style={styles.placeholderScreen}>
      <Text style={styles.placeholderText}>Medications Screen</Text>
    </View>
  );
}

function LinksScreen() {
  return (
    <View style={styles.placeholderScreen}>
      <Text style={styles.placeholderText}>Links Screen</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.placeholderScreen}>
      <Text style={styles.placeholderText}>Settings Screen</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Medications') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } else if (route.name === 'Add') {
              iconName = 'add-circle';
            } else if (route.name === 'Links') {
              iconName = focused ? 'link' : 'link-outline';
            } else if (route.name === 'Settings') {
              iconName = focused ? 'settings' : 'settings-outline';
            } else {
              iconName = 'ellipse-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textLight,
          headerShown: false,
          tabBarStyle: {
            height: Platform.OS === 'ios' ? 88 : 60,
            paddingBottom: Platform.OS === 'ios' ? 30 : 10,
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen
          name="Medications"
          component={MedicationsScreen}
        />
        <Tab.Screen
          name="Add"
          component={AddMedicationScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="add-circle" size={size * 1.3} color={color} />
            ),
          }}
        />
        <Tab.Screen name="Links" component={LinksScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cardSpacer: {
    marginBottom: 20,
  },
  fixedHeader: {
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 0,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textLight,
  },
  tabTextActive: {
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: colors.cardShadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchButton: {
    width: 52,
    height: 52,
  },
  inputGroup: {
    marginTop: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 16,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textLight,
  },
  saveButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
  placeholderScreen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: colors.textLight,
  },
});
