import { Stack } from "expo-router";

const MoreLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"  options={{ headerShown: false }}/>
      <Stack.Screen name="account-details"  options={{ headerShown: false }}/>
      <Stack.Screen name="account-limit"  options={{ headerShown: false }}/>
      <Stack.Screen name="tier-upgrade"  options={{ headerShown: false }}/>
      <Stack.Screen name="nin-details"  options={{ headerShown: false }}/>
      <Stack.Screen name="change-password"  options={{ headerShown: false }}/>
      <Stack.Screen name="settings"  options={{ headerShown: false }}/>
      <Stack.Screen name="reset-pin"  options={{ headerShown: false }}/>
      <Stack.Screen name="verify-phone"  options={{ headerShown: false }}/>
    </Stack>
  );
};

export default MoreLayout;
