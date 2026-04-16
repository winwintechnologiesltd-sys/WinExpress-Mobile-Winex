
import React, { createContext, useContext, useState } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastItem['type'], duration?: number) => void;
  hideToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const { colors } = useTheme();

  const showToast = (message: string, type: ToastItem['type'] = 'info', duration = 4000) => {
    const id = Date.now().toString();
    const newToast: ToastItem = { id, message, type, duration };
    
    setToasts(prev => [...prev, newToast]);

    // Auto hide after duration
    setTimeout(() => {
      hideToast(id);
    }, duration);
  };

  const hideToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const getToastColor = (type: ToastItem['type']) => {
    switch (type) {
      case 'success': return colors.success.text;
      case 'error': return colors.error.text;
      case 'warning': return colors.warning.text;
      case 'info': return colors.info.text;
      default: return colors.info.text;
    }
  };

  const getBackgroundColor = (type: ToastItem['type']) => {
    switch (type) {
      case 'success': return colors.success.background;
      case 'error': return colors.error.background;
      case 'warning': return colors.warning.background;
      case 'info': return colors.info.background;
      default: return colors.info.background;
    }
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      <View style={styles.container} pointerEvents="box-none">
        {toasts.map((toast, index) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onHide={() => hideToast(toast.id)}
            style={{ top: 60 + index * 70 }}
            backgroundColor={getBackgroundColor(toast.type)}
            textColor={getToastColor(toast.type)}
          />
        ))}
      </View>
    </ToastContext.Provider>
  );
};

// Toast Item Component
const ToastItem: React.FC<{
  toast: ToastItem;
  onHide: () => void;
  style: any;
  backgroundColor: string;
  textColor: string;
}> = ({ toast, onHide, style, backgroundColor, textColor }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(toast.duration || 4000 - 600),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide();
    });
  }, []);

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          backgroundColor,
          borderLeftColor: textColor,
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0],
              }),
            },
          ],
        },
        style,
      ]}
    >
      <Text style={[styles.toastText, { color: textColor }]}>
        {toast.message}
      </Text>
    </Animated.View>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
  },
  toast: {
    marginHorizontal: 20,
    marginVertical: 4,
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  toastText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});