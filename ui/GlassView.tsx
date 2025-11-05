import React from "react";
import { View, StyleSheet, ViewProps } from "react-native";
import { BlurView } from "expo-blur";
import { glass, radii, shadows } from "../theme/tokens";

type Props = ViewProps & {
  blur?: number;
  borderRadius?: number;
  padding?: number;
};

export const GlassView: React.FC<Props> = ({
  blur = glass.blurMd,
  borderRadius = radii.lg,
  padding = 0,
  style,
  children,
  ...rest
}) => {
  return (
    <View style={[{ borderRadius, overflow: "hidden" }, shadows.card, style]} {...rest}>
      <BlurView intensity={blur} tint="light" style={StyleSheet.absoluteFillObject} />
      <View
        style={{
          backgroundColor: glass.tintLight,
          borderRadius,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: glass.stroke,
          padding,
        }}
      >
        {children}
      </View>
    </View>
  );
};
