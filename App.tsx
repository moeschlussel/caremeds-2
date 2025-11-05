import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Platform,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { GlassCard } from './ui/GlassCard';
import { GlassIconButton } from './ui/GlassIconButton';
import { GlassButton } from './ui/GlassButton';
import { GlassInput } from './ui/GlassInput';
import { DynamicButtonGroup, ButtonOption } from './ui/DynamicButtonGroup';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  mockMedicationDatabase,
  generateMockOCRResult,
  MedicationSearchResult,
  OCRResult,
  FrequencyType,
  TimeOfDayType,
  MealType,
} from './data/mockMedications';
import { palette } from './theme/tokens';
import { SettingsScreen } from './screens/SettingsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PrivacyScreen } from './screens/PrivacyScreen';

const Tab = createBottomTabNavigator();
const SettingsStack = createNativeStackNavigator();

type TabType = 'search' | 'camera' | 'manual';

// Add Medication Screen Component
function AddMedicationScreen() {
  // Tab state
  const [activeTab, setActiveTab] = useState<TabType>('search');

  // Search tab state
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<MedicationSearchResult | null>(null);

  // Camera tab state
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processingOCR, setProcessingOCR] = useState(false);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);

  // Shared medication form state
  const [generic, setGeneric] = useState('');
  const [brand, setBrand] = useState('');
  const [selectedStrength, setSelectedStrength] = useState<Set<string>>(new Set());
  const [selectedForm, setSelectedForm] = useState<Set<string>>(new Set());
  const [selectedFrequency, setSelectedFrequency] = useState<Set<string>>(new Set());
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<Set<string>>(new Set());
  const [selectedMeals, setSelectedMeals] = useState<Set<string>>(new Set());
  const [selectedQuantity, setSelectedQuantity] = useState<Set<string>>(new Set());
  const [selectedRefills, setSelectedRefills] = useState<Set<string>>(new Set());
  const [instructions, setInstructions] = useState('');

  // Handle search
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Please enter a medication name');
      return;
    }

    setSearching(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const result = mockMedicationDatabase[searchQuery.toLowerCase()];

    if (result) {
      setSearchResult(result);
      autoPopulateFromResult(result);
      Alert.alert('Success', `Found ${result.medication.generic}!`);
    } else {
      Alert.alert(
        'Not Found',
        `"${searchQuery}" not in mock database. Try: Metformin, Aspirin, Lisinopril, or Meloxicam`
      );
    }

    setSearching(false);
  };

  // Auto-populate form from search result
  const autoPopulateFromResult = (result: MedicationSearchResult) => {
    setGeneric(result.medication.generic);

    // Auto-select preselected options
    const preselectedStrength = result.options.strengths
      .filter((s) => s.isPreSelected)
      .map((s) => s.value);
    setSelectedStrength(new Set(preselectedStrength));

    const preselectedForm = result.options.forms
      .filter((f) => f.isPreSelected)
      .map((f) => f.value);
    setSelectedForm(new Set(preselectedForm));

    const preselectedFrequency = result.options.frequencies
      .filter((f) => f.isPreSelected)
      .map((f) => f.value);
    setSelectedFrequency(new Set(preselectedFrequency));

    const preselectedQuantity = result.options.quantities
      .filter((q) => q.isPreSelected)
      .map((q) => q.value);
    setSelectedQuantity(new Set(preselectedQuantity));

    const preselectedRefills = result.options.refills
      .filter((r) => r.isPreSelected)
      .map((r) => r.value);
    setSelectedRefills(new Set(preselectedRefills));

    // Set timing hints
    if (result.timingHints?.preferredTimeOfDay) {
      setInstructions(result.timingHints.preferredTimeOfDay);
    }
  };

  // Handle image picker
  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera roll permissions are required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      processOCRImage(result.assets[0].uri);
    }
  };

  // Handle camera
  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera permissions are required');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      processOCRImage(result.assets[0].uri);
    }
  };

  // Process OCR (mock)
  const processOCRImage = async (imageUri: string) => {
    setProcessingOCR(true);

    // Simulate OCR processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Randomly select a medication for demo
    const medications = ['metformin', 'aspirin', 'lisinopril', 'meloxicam'];
    const randomMed = medications[Math.floor(Math.random() * medications.length)];

    try {
      const result = generateMockOCRResult(randomMed);
      setOcrResult(result);
      autoPopulateFromResult(result);
      Alert.alert('OCR Complete', `Detected ${result.medication.generic} prescription!`);
    } catch (error) {
      Alert.alert('OCR Error', 'Failed to process image');
    }

    setProcessingOCR(false);
  };

  // Handle dynamic button selection
  const handleToggleSelection = (
    value: string,
    selectedSet: Set<string>,
    setSelectedSet: React.Dispatch<React.SetStateAction<Set<string>>>,
    multiSelect: boolean = false
  ) => {
    const newSet = new Set(selectedSet);
    if (newSet.has(value)) {
      newSet.delete(value);
    } else {
      if (!multiSelect) {
        newSet.clear();
      }
      newSet.add(value);
    }
    setSelectedSet(newSet);
  };

  // Clear all form data
  const handleClear = () => {
    setGeneric('');
    setBrand('');
    setSelectedStrength(new Set());
    setSelectedForm(new Set());
    setSelectedFrequency(new Set());
    setSelectedTimeOfDay(new Set());
    setSelectedMeals(new Set());
    setSelectedQuantity(new Set());
    setSelectedRefills(new Set());
    setInstructions('');
    setSearchQuery('');
    setSearchResult(null);
    setSelectedImage(null);
    setOcrResult(null);
  };

  // Save medication
  const handleSave = () => {
    if (!generic.trim()) {
      Alert.alert('Error', 'Please enter a medication name');
      return;
    }

    Alert.alert(
      'Success',
      `Medication saved!\n\nGeneric: ${generic}\nBrand: ${brand || 'N/A'}\nStrength: ${Array.from(selectedStrength).join(', ') || 'N/A'}\nFrequency: ${Array.from(selectedFrequency).join(', ') || 'N/A'}`,
      [{ text: 'OK', onPress: handleClear }]
    );
  };

  // Render Search Tab
  const renderSearchTab = () => {
    const hasResult = searchResult !== null;

    return (
      <View>
        <GlassCard
          title="Search Medications"
          description="Enter the medication name to search our database"
          style={styles.cardSpacer}
        >
          <View style={styles.searchContainer}>
            <GlassInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="e.g. Metformin, Aspirin..."
              style={{ flex: 1 }}
            />
          </View>
          <View style={{ marginTop: 16 }}>
            <GlassButton
              label={searching ? 'Searching...' : 'Search'}
              onPress={handleSearch}
              variant="primary"
            />
          </View>
        </GlassCard>

        {hasResult && renderMedicationForm()}
      </View>
    );
  };

  // Render Camera Tab
  const renderCameraTab = () => {
    return (
      <View>
        <GlassCard
          title="Scan Prescription"
          description="Take a photo or choose from your library"
          style={styles.cardSpacer}
        >
          <View style={styles.cameraButtons}>
            <GlassButton label="Take Photo" onPress={handleTakePhoto} variant="primary" />
            <GlassButton
              label="Choose Image"
              onPress={handlePickImage}
              variant="secondary"
              style={{ marginTop: 12 }}
            />
          </View>

          {processingOCR && (
            <View style={styles.processingContainer}>
              <ActivityIndicator size="large" color={palette.violet} />
              <Text style={styles.processingText}>Processing OCR...</Text>
            </View>
          )}

          {selectedImage && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
            </View>
          )}
        </GlassCard>

        {ocrResult && (
          <GlassCard title="OCR Extraction" style={styles.cardSpacer}>
            <Text style={styles.ocrText}>Rx #: {ocrResult.ocrExtraction.rxNumber}</Text>
            <Text style={styles.ocrText}>Pharmacy: {ocrResult.ocrExtraction.pharmacy}</Text>
            <Text style={styles.ocrText}>Doctor: {ocrResult.ocrExtraction.doctorName}</Text>
          </GlassCard>
        )}

        {ocrResult && renderMedicationForm()}
      </View>
    );
  };

  // Render Manual Tab
  const renderManualTab = () => {
    return (
      <View>
        <GlassCard
          title="Manual Entry"
          description="Enter medication details manually"
          style={styles.cardSpacer}
        >
          <GlassInput
            label="Generic Name"
            value={generic}
            onChangeText={setGeneric}
            placeholder="e.g. Metformin"
          />
          <View style={{ height: 16 }} />
          <GlassInput
            label="Brand Name (Optional)"
            value={brand}
            onChangeText={setBrand}
            placeholder="e.g. Glucophage"
          />
        </GlassCard>

        {renderMedicationForm()}
      </View>
    );
  };

  // Render shared medication form
  const renderMedicationForm = () => {
    // Get current result for options
    const currentResult = searchResult || ocrResult;

    // Manual entry options
    const manualStrengthOptions: ButtonOption[] = [
      { value: '5mg', label: '5mg' },
      { value: '10mg', label: '10mg' },
      { value: '25mg', label: '25mg' },
      { value: '50mg', label: '50mg' },
      { value: '100mg', label: '100mg' },
      { value: 'other', label: 'Other' },
    ];

    const manualFormOptions: ButtonOption[] = [
      { value: 'tablet', label: 'Tablet' },
      { value: 'capsule', label: 'Capsule' },
      { value: 'liquid', label: 'Liquid' },
      { value: 'injection', label: 'Injection' },
      { value: 'cream', label: 'Cream' },
      { value: 'inhaler', label: 'Inhaler' },
    ];

    const frequencyOptions: ButtonOption[] = [
      { value: 'qd', label: 'Once daily' },
      { value: 'bid', label: 'Twice daily' },
      { value: 'tid', label: 'Three times daily' },
      { value: 'qid', label: 'Four times daily' },
      { value: 'weekly', label: 'Weekly' },
      { value: 'prn', label: 'As needed' },
    ];

    const timeOfDayOptions: ButtonOption[] = [
      { value: 'morning', label: 'Morning' },
      { value: 'afternoon', label: 'Afternoon' },
      { value: 'evening', label: 'Evening' },
      { value: 'bedtime', label: 'Bedtime' },
    ];

    const mealOptions: ButtonOption[] = [
      { value: 'breakfast', label: 'Breakfast' },
      { value: 'lunch', label: 'Lunch' },
      { value: 'dinner', label: 'Dinner' },
    ];

    const quantityOptions: ButtonOption[] = [
      { value: '30', label: '30' },
      { value: '60', label: '60' },
      { value: '90', label: '90' },
      { value: '120', label: '120' },
      { value: 'other', label: 'Other' },
    ];

    const refillOptions: ButtonOption[] = [
      { value: '0', label: 'No refills' },
      { value: '1', label: '1 refill' },
      { value: '3', label: '3 refills' },
      { value: '6', label: '6 refills' },
      { value: '12', label: '12 refills' },
    ];

    return (
      <>
        {/* Medication Information */}
        {activeTab !== 'manual' && (
          <GlassCard title="Medication Information" style={styles.cardSpacer}>
            <GlassInput label="Generic Name" value={generic} onChangeText={setGeneric} />
            <View style={{ height: 16 }} />
            <GlassInput
              label="Brand Name (Optional)"
              value={brand}
              onChangeText={setBrand}
              placeholder="e.g. Glucophage"
            />
          </GlassCard>
        )}

        {/* Strength */}
        <GlassCard title="Strength" style={styles.cardSpacer}>
          <DynamicButtonGroup
            options={currentResult?.options.strengths || manualStrengthOptions}
            selectedValues={selectedStrength}
            onSelect={(value) =>
              handleToggleSelection(value, selectedStrength, setSelectedStrength, false)
            }
            columns={2}
          />
        </GlassCard>

        {/* Form */}
        <GlassCard title="Form" style={styles.cardSpacer}>
          <DynamicButtonGroup
            options={currentResult?.options.forms || manualFormOptions}
            selectedValues={selectedForm}
            onSelect={(value) => handleToggleSelection(value, selectedForm, setSelectedForm, false)}
            columns={2}
          />
        </GlassCard>

        {/* Frequency */}
        <GlassCard title="Frequency" style={styles.cardSpacer}>
          <DynamicButtonGroup
            options={currentResult?.options.frequencies || frequencyOptions}
            selectedValues={selectedFrequency}
            onSelect={(value) =>
              handleToggleSelection(value, selectedFrequency, setSelectedFrequency, false)
            }
            columns={2}
          />
        </GlassCard>

        {/* Time of Day */}
        <GlassCard
          title="Time of Day"
          description="When to take (select multiple)"
          style={styles.cardSpacer}
        >
          <DynamicButtonGroup
            options={timeOfDayOptions}
            selectedValues={selectedTimeOfDay}
            onSelect={(value) =>
              handleToggleSelection(value, selectedTimeOfDay, setSelectedTimeOfDay, true)
            }
            multiSelect
            columns={2}
          />
        </GlassCard>

        {/* Meals (optional) */}
        <GlassCard
          title="With Meals (Optional)"
          description="If medication should be taken with food"
          style={styles.cardSpacer}
        >
          <DynamicButtonGroup
            options={mealOptions}
            selectedValues={selectedMeals}
            onSelect={(value) =>
              handleToggleSelection(value, selectedMeals, setSelectedMeals, true)
            }
            multiSelect
            columns={3}
          />
        </GlassCard>

        {/* Quantity */}
        <GlassCard title="Quantity" style={styles.cardSpacer}>
          <DynamicButtonGroup
            options={currentResult?.options.quantities || quantityOptions}
            selectedValues={selectedQuantity}
            onSelect={(value) =>
              handleToggleSelection(value, selectedQuantity, setSelectedQuantity, false)
            }
            columns={3}
          />
        </GlassCard>

        {/* Refills */}
        <GlassCard title="Refills" style={styles.cardSpacer}>
          <DynamicButtonGroup
            options={currentResult?.options.refills || refillOptions}
            selectedValues={selectedRefills}
            onSelect={(value) =>
              handleToggleSelection(value, selectedRefills, setSelectedRefills, false)
            }
            columns={3}
          />
        </GlassCard>

        {/* Instructions */}
        <GlassCard title="Special Instructions" style={styles.cardSpacer}>
          <GlassInput
            value={instructions}
            onChangeText={setInstructions}
            placeholder="e.g. Take with food, avoid alcohol..."
            multiline
            numberOfLines={3}
            style={{ minHeight: 80, textAlignVertical: 'top' }}
          />
        </GlassCard>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <GlassButton
            label="Clear"
            onPress={handleClear}
            variant="secondary"
            style={{ flex: 1 }}
          />
          <View style={{ width: 12 }} />
          <GlassButton label="Save Medication" onPress={handleSave} variant="primary" style={{ flex: 2 }} />
        </View>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.fixedHeader}>
        <Text style={styles.headerTitle}>Add Medication</Text>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <GlassButton
            label="Search"
            onPress={() => setActiveTab('search')}
            variant={activeTab === 'search' ? 'primary' : 'secondary'}
            style={{ flex: 1 }}
          />
          <GlassButton
            label="Scan"
            onPress={() => setActiveTab('camera')}
            variant={activeTab === 'camera' ? 'primary' : 'secondary'}
            style={{ flex: 1 }}
          />
          <GlassButton
            label="Manual"
            onPress={() => setActiveTab('manual')}
            variant={activeTab === 'manual' ? 'primary' : 'secondary'}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'search' && renderSearchTab()}
        {activeTab === 'camera' && renderCameraTab()}
        {activeTab === 'manual' && renderManualTab()}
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

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
      <SettingsStack.Screen name="Profile" component={ProfileScreen} />
      <SettingsStack.Screen name="Notifications" component={NotificationsScreen} />
      <SettingsStack.Screen name="Privacy" component={PrivacyScreen} />
    </SettingsStack.Navigator>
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
          tabBarActiveTintColor: palette.violet,
          tabBarInactiveTintColor: palette.gray500,
          headerShown: false,
          tabBarStyle: {
            height: Platform.OS === 'ios' ? 88 : 60,
            paddingBottom: Platform.OS === 'ios' ? 30 : 10,
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
            backgroundColor: palette.white,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Medications" component={MedicationsScreen} />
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
        <Tab.Screen name="Settings" component={SettingsStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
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
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 8,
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
  searchContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cameraButtons: {
    gap: 12,
  },
  processingContainer: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 20,
  },
  processingText: {
    marginTop: 12,
    fontSize: 16,
    color: palette.gray700,
  },
  imagePreview: {
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  ocrText: {
    fontSize: 16,
    color: palette.gray700,
    marginBottom: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  placeholderScreen: {
    flex: 1,
    backgroundColor: palette.bg0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: palette.gray500,
  },
});
