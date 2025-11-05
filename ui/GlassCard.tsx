import React from "react";
import { View, Text, ViewProps } from "react-native";
import { GlassView } from "./GlassView";
import { spacing, type, palette } from "../theme/tokens";

type Props = ViewProps & {
  title: string;
  description?: string;
};

export const GlassCard: React.FC<React.PropsWithChildren<Props>> = ({
  title,
  description,
  children,
  style,
  ...rest
}) => {
  return (
    <GlassView padding={spacing.lg} style={style} {...rest}>
      <Text style={{ fontSize: type.h2, fontWeight: "700", color: palette.gray900 }}>{title}</Text>
      {!!description && (
        <Text
          style={{
            fontSize: type.body,
            color: palette.gray500,
            marginTop: spacing.sm / 2,
          }}
        >
          {description}
        </Text>
      )}
      <View style={{ marginTop: spacing.md }}>{children}</View>
    </GlassView>
  );
};
