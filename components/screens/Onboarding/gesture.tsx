import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { onboardingSteps } from "./data";
import { Typography } from '@/constants/Typography';
import Button from '@/components/Button';
import Button2 from '@/components/Button2';
import { router } from 'expo-router';
import ONBOARDING from '@/assets/svg/onboard';


type OnboardingGestureProps = {
  screenIndex: number;
};


const OnboardingSteps = ({ screenIndex }: OnboardingGestureProps) => {
  const data = onboardingSteps[screenIndex];

  const handleCreateAccount = () => {
    // Handle create account
    router.push('/(auth)/signup')
  };

  const handleLogin = () => {
    // Handle login
    router.push('/(auth)/login')
  };

  return (
    <View style={styles.pageContent}>
      {/* Top section with image */}
      <View style={styles.imageWrapper}>
        <View style={styles.imageContainer}>
          <ONBOARDING />
        </View>
      </View>

      {/* Bottom content section */}
      <View style={styles.contentWrapper}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            {data.title}
          </Text>
          <Text style={styles.description}>
            {data.description}
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <Button
            onPress={handleCreateAccount}
            text="Create Account"
          />
          <Button2
            onPress={handleLogin}
            text="Login"
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  pageContent: {
    flex: 1,
  },
  imageWrapper: {
    flex: 1,
     backgroundColor: '#FFD4A3',
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  image: {
    width: '60%',
    height: '50%',
    resizeMode: 'contain',
  },
  contentWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    paddingBottom: 60,
    paddingTop: 56,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  textContainer: {
    marginBottom: 56,
    gap: 16,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
    fontFamily: Typography.fontFamily.bold,
    color: '#000000',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: Typography.fontFamily.regular,
    color: '#A8A8A8',
  },
  buttonsContainer: {
    gap: 16,
  },
})

export default OnboardingSteps


