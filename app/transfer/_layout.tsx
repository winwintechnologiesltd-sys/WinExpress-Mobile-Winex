import { Stack } from "expo-router";

const TransferLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="send-money" options={{ headerShown: false }} />
      <Stack.Screen name="amount-input" options={{ headerShown: false }} />
      <Stack.Screen name="airtime" options={{ headerShown: false }} />
    </Stack>
  );
};

export default TransferLayout;
