import React from 'react';
import { View, Text, TextInput, TextInputProps, StyleSheet } from 'react-native';
import { palette, radii, spacing, type } from '../theme/tokens';
import { glass } from '../theme/tokens';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

export const GlassInput: React.FC<Props> = ({ label, error, style, ...props }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={palette.gray500}
          {...props}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: type.label,
    fontWeight: '600',
    color: palette.gray900,
    marginBottom: spacing.sm / 2,
  },
  inputWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: glass.stroke,
    overflow: 'hidden',
  },
  input: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: type.body,
    color: palette.gray900,
    minHeight: 52,
  },
  error: {
    fontSize: 14,
    color: '#EF4444',
    marginTop: spacing.sm / 2,
  },
});
