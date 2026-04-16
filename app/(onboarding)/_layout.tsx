import { Stack } from "expo-router";
import { useTheme } from "../../hooks/useTheme";

import React from "react";

const OnboardingLayout = () => {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default OnboardingLayout;
