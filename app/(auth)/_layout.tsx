import { Stack } from "expo-router";
import { useTheme } from "../../hooks/useTheme";
import React from "react";

const AuthLayout = () => {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.secondary.background },
      }}
    >
      <Stack.Screen name="signup" />
      <Stack.Screen name="login" />
      <Stack.Screen name="verify-phone" />
      <Stack.Screen name="forget-password" />
      <Stack.Screen name="forget-verify-phone" />
      <Stack.Screen name="new-password" />
      <Stack.Screen name="set-pin" />
      <Stack.Screen name="set-password" />
    </Stack>
  );
};

export default AuthLayout;