// components/ConfirmationModal.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography } from '@/constants/Typography';
import { Modal } from './Modal';
import Button from './Button';

interface ConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'default' | 'danger';
  isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  visible,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'default',
  isLoading = false,
}) => {
  const { colors } = useTheme();

  const getConfirmButtonVariant = () => {
    return type === 'danger' ? 'danger' : 'primary';
  };

  return (
    <Modal visible={visible} onClose={onClose} title={title}>
      <View style={styles.content}>
        <Text style={[styles.message, { color: colors.text.body }]}>
          {message}
        </Text>
        
        <View style={styles.buttonsContainer}>
          <Button
            text={cancelText}
            onPress={onClose}
        //    variant="secondary"
            style={styles.button}
            disabled={isLoading}
          />
          <Button
            text={confirmText}
            onPress={onConfirm}
           // variant={getConfirmButtonVariant()}
            style={styles.button}
         //   loading={isLoading}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 24,
  },
  message: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    lineHeight: Typography.lineHeight.xl,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
});