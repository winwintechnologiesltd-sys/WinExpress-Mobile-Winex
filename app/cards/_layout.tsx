import { Stack } from "expo-router";

const CardsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="card-details" options={{ headerShown: false }} />
      <Stack.Screen name="payment-details" options={{ headerShown: false }} />
      <Stack.Screen name="payment-success" options={{ headerShown: false }} />
    </Stack>
  );
};

export default CardsLayout;
