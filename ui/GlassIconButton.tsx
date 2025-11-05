import React from "react";
import { Pressable, View, ViewStyle } from "react-native";
import { GlassView } from "./GlassView";
import { radii, spacing } from "../theme/tokens";

type Props = {
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
};

export const GlassIconButton: React.FC<Props> = ({ onPress, children, style }) => {
  return (
    <Pressable onPress={onPress} style={style}>
      <GlassView borderRadius={radii.md} padding={0} style={{ width: "100%", height: "100%" }}>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            padding: spacing.sm,
          }}
        >
          {children}
        </View>
      </GlassView>
    </Pressable>
  );
};
