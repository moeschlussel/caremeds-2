// Mock medication data structures
export type ReleaseType = 'IR' | 'ER' | 'XR' | 'SR';
export type FrequencyType = 'qd' | 'bid' | 'tid' | 'qid' | 'weekly' | 'biweekly' | 'monthly' | 'prn';
export type TimeOfDayType = 'morning' | 'afternoon' | 'evening' | 'bedtime';
export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface MedicationOption {
  value: string;
  label: string;
  confidence?: number;
  isPreSelected?: boolean;
  releaseType?: ReleaseType;
}

export interface MedicationSearchResult {
  medication: {
    generic: string;
    commonBrands: string[];
    rxnormId: string;
  };
  confidence: {
    overall: number;
    strength?: number;
    form?: number;
  };
  options: {
    strengths: MedicationOption[];
    forms: MedicationOption[];
    frequencies: MedicationOption[];
    quantities: MedicationOption[];
    refills: MedicationOption[];
  };
  timingHints?: {
    preferredTimeOfDay?: string;
    foodRequirements?: {
      withFood?: boolean;
      emptyStomach?: boolean;
    };
  };
  safetyAlerts?: Array<{
    type: 'warning' | 'info' | 'error';
    message: string;
  }>;
}

export interface OCRResult extends MedicationSearchResult {
  ocrExtraction: {
    patientName?: string;
    prescribedDate?: string;
    rxNumber?: string;
    pharmacy?: string;
    pharmacyPhone?: string;
    doctorName?: string;
    instructions?: string;
    quantityPrescribed?: string;
    refills?: string;
    dateFilled?: string;
    expiryDate?: string;
  };
}

// Mock medication database
export const mockMedicationDatabase: Record<string, MedicationSearchResult> = {
  metformin: {
    medication: {
      generic: 'Metformin',
      commonBrands: ['Glucophage', 'Fortamet', 'Glumetza'],
      rxnormId: '6809',
    },
    confidence: {
      overall: 0.95,
      strength: 0.9,
      form: 0.95,
    },
    options: {
      strengths: [
        { value: '500mg', label: '500mg', confidence: 0.9, isPreSelected: true, releaseType: 'IR' },
        { value: '850mg', label: '850mg', confidence: 0.8, releaseType: 'IR' },
        { value: '1000mg', label: '1000mg', confidence: 0.85, releaseType: 'ER' },
      ],
      forms: [
        { value: 'tablet', label: 'Tablet', confidence: 0.95, isPreSelected: true },
      ],
      frequencies: [
        { value: 'bid', label: 'Twice daily', confidence: 0.85, isPreSelected: true },
        { value: 'qd', label: 'Once daily', confidence: 0.7 },
        { value: 'tid', label: 'Three times daily', confidence: 0.5 },
      ],
      quantities: [
        { value: '60', label: '60', confidence: 0.9, isPreSelected: true },
        { value: '90', label: '90', confidence: 0.7 },
        { value: '120', label: '120', confidence: 0.5 },
      ],
      refills: [
        { value: '3', label: '3 refills', confidence: 0.8, isPreSelected: false },
        { value: '6', label: '6 refills', confidence: 0.6 },
        { value: '12', label: '12 refills', confidence: 0.4 },
      ],
    },
    timingHints: {
      preferredTimeOfDay: 'with breakfast and dinner',
      foodRequirements: {
        withFood: true,
        emptyStomach: false,
      },
    },
    safetyAlerts: [
      {
        type: 'warning',
        message: 'May cause gastrointestinal upset. Take with food.',
      },
    ],
  },
  aspirin: {
    medication: {
      generic: 'Aspirin',
      commonBrands: ['Bayer', 'Ecotrin', 'Bufferin'],
      rxnormId: '1191',
    },
    confidence: {
      overall: 0.95,
      strength: 0.95,
      form: 0.9,
    },
    options: {
      strengths: [
        { value: '81mg', label: '81mg (Low-dose)', confidence: 0.95, isPreSelected: true },
        { value: '325mg', label: '325mg (Regular)', confidence: 0.9 },
      ],
      forms: [
        { value: 'tablet', label: 'Tablet', confidence: 0.9, isPreSelected: true },
        { value: 'enteric', label: 'Enteric-coated', confidence: 0.85 },
      ],
      frequencies: [
        { value: 'qd', label: 'Once daily', confidence: 0.95, isPreSelected: true },
      ],
      quantities: [
        { value: '30', label: '30', confidence: 0.85 },
        { value: '90', label: '90', confidence: 0.9, isPreSelected: true },
      ],
      refills: [
        { value: '6', label: '6 refills', confidence: 0.9, isPreSelected: true },
        { value: '12', label: '12 refills', confidence: 0.8 },
      ],
    },
    timingHints: {
      preferredTimeOfDay: 'morning with breakfast',
      foodRequirements: {
        withFood: true,
      },
    },
    safetyAlerts: [
      {
        type: 'warning',
        message: 'May increase bleeding risk. Inform surgeon before procedures.',
      },
    ],
  },
  lisinopril: {
    medication: {
      generic: 'Lisinopril',
      commonBrands: ['Prinivil', 'Zestril'],
      rxnormId: '29046',
    },
    confidence: {
      overall: 0.92,
      strength: 0.88,
      form: 0.95,
    },
    options: {
      strengths: [
        { value: '10mg', label: '10mg', confidence: 0.88, isPreSelected: true },
        { value: '20mg', label: '20mg', confidence: 0.85 },
        { value: '40mg', label: '40mg', confidence: 0.7 },
      ],
      forms: [
        { value: 'tablet', label: 'Tablet', confidence: 0.95, isPreSelected: true },
      ],
      frequencies: [
        { value: 'qd', label: 'Once daily', confidence: 0.95, isPreSelected: true },
      ],
      quantities: [
        { value: '30', label: '30', confidence: 0.9, isPreSelected: true },
        { value: '90', label: '90', confidence: 0.8 },
      ],
      refills: [
        { value: '3', label: '3 refills', confidence: 0.85, isPreSelected: true },
        { value: '6', label: '6 refills', confidence: 0.75 },
      ],
    },
    timingHints: {
      preferredTimeOfDay: 'morning',
      foodRequirements: {
        withFood: false,
        emptyStomach: false,
      },
    },
    safetyAlerts: [
      {
        type: 'info',
        message: 'Monitor blood pressure regularly.',
      },
    ],
  },
  meloxicam: {
    medication: {
      generic: 'Meloxicam',
      commonBrands: ['Mobic', 'Vivlodex'],
      rxnormId: '22211',
    },
    confidence: {
      overall: 0.93,
      strength: 0.9,
      form: 0.95,
    },
    options: {
      strengths: [
        { value: '7.5mg', label: '7.5mg', confidence: 0.9, isPreSelected: true },
        { value: '15mg', label: '15mg', confidence: 0.85 },
      ],
      forms: [
        { value: 'tablet', label: 'Tablet', confidence: 0.95, isPreSelected: true },
      ],
      frequencies: [
        { value: 'qd', label: 'Once daily', confidence: 0.95, isPreSelected: true },
      ],
      quantities: [
        { value: '30', label: '30', confidence: 0.9, isPreSelected: true },
        { value: '60', label: '60', confidence: 0.75 },
      ],
      refills: [
        { value: '2', label: '2 refills', confidence: 0.8, isPreSelected: true },
        { value: '3', label: '3 refills', confidence: 0.7 },
      ],
    },
    timingHints: {
      preferredTimeOfDay: 'with breakfast or dinner',
      foodRequirements: {
        withFood: true,
      },
    },
    safetyAlerts: [
      {
        type: 'warning',
        message: 'NSAID: May increase cardiovascular and GI risks. Take with food.',
      },
    ],
  },
};

// Mock OCR result generator
export function generateMockOCRResult(medicationKey: string): OCRResult {
  const baseResult = mockMedicationDatabase[medicationKey];
  if (!baseResult) {
    throw new Error('Medication not found in mock database');
  }

  return {
    ...baseResult,
    ocrExtraction: {
      patientName: 'John Doe',
      prescribedDate: '2025-01-15',
      rxNumber: `RX${Math.floor(Math.random() * 1000000)}`,
      pharmacy: 'CVS Pharmacy',
      pharmacyPhone: '555-0123',
      doctorName: 'Dr. Sarah Smith',
      instructions: 'Take as directed',
      quantityPrescribed: baseResult.options.quantities.find(q => q.isPreSelected)?.value || '30',
      refills: baseResult.options.refills.find(r => r.isPreSelected)?.value || '3',
      dateFilled: '2025-01-15',
      expiryDate: '2026-01-15',
    },
  };
}
