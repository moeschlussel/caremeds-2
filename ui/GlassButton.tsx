import React from "react";
import { Pressable, Text, ViewStyle } from "react-native";
import { GlassView } from "./GlassView";
import { palette, radii, spacing, type } from "../theme/tokens";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  style?: ViewStyle;
};

export const GlassButton: React.FC<Props> = ({ label, onPress, variant = "primary", style }) => {
  const tint = variant === "primary" ? palette.indigo : "rgba(255,255,255,0.55)";
  const color = variant === "primary" ? palette.white : palette.gray900;

  return (
    <Pressable onPress={onPress} style={style}>
      <GlassView borderRadius={radii.pill} padding={0} blur={16} style={{ flex: 1 }}>
        <Text
          style={{
            textAlign: "center",
            paddingVertical: spacing.md,
            fontSize: type.label,
            fontWeight: "700",
            color,
            backgroundColor: tint,
            borderRadius: radii.pill,
          }}
        >
          {label}
        </Text>
      </GlassView>
    </Pressable>
  );
};
