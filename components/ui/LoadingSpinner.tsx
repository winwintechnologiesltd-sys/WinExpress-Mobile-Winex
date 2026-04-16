import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  overlay?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  overlay = false,
}) => {
  const { colors } = useTheme();

  const spinnerStyles = StyleSheet.create({
    container: {
      flex: overlay ? 1 : 0,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: overlay ? colors.secondary.background + '80' : 'transparent',
      position: overlay ? 'absolute' : 'relative',
      top: overlay ? 0 : undefined,
      left: overlay ? 0 : undefined,
      right: overlay ? 0 : undefined,
      bottom: overlay ? 0 : undefined,
      zIndex: overlay ? 9999 : undefined,
    },
  });

  return (
    <View style={spinnerStyles.container}>
      <ActivityIndicator size={size} color={colors.secondary.dark} />
    </View>
  );
};



