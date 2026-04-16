import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import React, { useEffect, useState } from "react";
import { View } from "react-native";

const Home = () => {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<
    boolean | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUserStatus = async () => {
      // Check if onboarding is complete
      const onboardingStatus = await AsyncStorage.getItem(
        "completedOnboarding"
      );
      setIsOnboardingComplete(onboardingStatus === "Done");
      setIsLoading(false);
    };

    checkUserStatus();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <LoadingSpinner />
      </View>
    );
  }

  if (!isOnboardingComplete) {
    // @ts-ignore
    return <Redirect href={`/(onboarding)`} />;
  }

  if (isOnboardingComplete) {
    //@ts-ignore
    return <Redirect href={`/(auth)/login`} />;
  }
};

export default Home;
