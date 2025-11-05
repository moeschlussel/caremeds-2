import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { GlassView } from './GlassView';
import { palette, radii, spacing, type } from '../theme/tokens';

export interface ButtonOption {
  value: string;
  label: string;
  isPreSelected?: boolean;
}

interface Props {
  options: ButtonOption[];
  selectedValues: Set<string>;
  onSelect: (value: string) => void;
  multiSelect?: boolean;
  columns?: number;
}

export const DynamicButtonGroup: React.FC<Props> = ({
  options,
  selectedValues,
  onSelect,
  multiSelect = false,
  columns = 2,
}) => {
  const isSelected = (value: string) => selectedValues.has(value);

  return (
    <View style={styles.container}>
      {options.map((option) => {
        const selected = isSelected(option.value);
        return (
          <Pressable
            key={option.value}
            style={[styles.optionWrapper, { flex: 1 / columns }]}
            onPress={() => onSelect(option.value)}
          >
            <GlassView
              borderRadius={radii.md}
              padding={0}
              blur={16}
              style={[styles.optionButton, selected && styles.optionButtonSelected]}
            >
              <View
                style={[
                  styles.optionContent,
                  selected && { backgroundColor: 'rgba(139, 92, 246, 0.15)' },
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    selected && { color: palette.violet, fontWeight: '700' },
                  ]}
                  numberOfLines={2}
                  adjustsFontSizeToFit
                >
                  {option.label}
                </Text>
                {option.isPreSelected && !selected && (
                  <View style={styles.suggestedBadge}>
                    <Text style={styles.suggestedText}>AI</Text>
                  </View>
                )}
              </View>
            </GlassView>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionWrapper: {
    minWidth: 0,
  },
  optionButton: {
    overflow: 'visible',
  },
  optionButtonSelected: {
    borderWidth: 2,
    borderColor: palette.violet,
  },
  optionContent: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.md,
    minHeight: 52,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  optionText: {
    fontSize: type.body,
    fontWeight: '600',
    color: palette.gray700,
    textAlign: 'center',
  },
  suggestedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: palette.teal,
    borderRadius: radii.pill,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  suggestedText: {
    fontSize: 10,
    fontWeight: '700',
    color: palette.white,
  },
});
