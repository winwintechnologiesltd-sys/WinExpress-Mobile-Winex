// components/TransferConfirmationModal.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Typography } from '@/constants/Typography';
import { Modal } from './Modal';
import Button from './Button';

interface TransferConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  amount: number;
  recipient: string;
  bank?: string;
  accountNumber?: string;
  narration?: string;
  isLoading?: boolean;
}

export const TransferConfirmationModal: React.FC<TransferConfirmationModalProps> = ({
  visible,
  onClose,
  onConfirm,
  amount,
  recipient,
  bank,
  accountNumber,
  narration,
  isLoading = false,
}) => {
  const { colors } = useTheme();

  const formatAmount = (amt: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(amt);
  };

  const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <View style={styles.detailRow}>
      <Text style={[styles.detailLabel, { color: colors.text.helper }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: colors.text.body }]}>{value}</Text>
    </View>
  );

  return (
    <Modal visible={visible} onClose={onClose} title="Confirm Transfer">
      <View style={styles.content}>
        <View style={styles.amountContainer}>
          <Text style={[styles.amount, { color: colors.text.title }]}>
            {formatAmount(amount)}
          </Text>
        </View>

        <View style={styles.detailsContainer}>
          <DetailRow label="To" value={recipient} />
          {bank && <DetailRow label="Bank" value={bank} />}
          {accountNumber && <DetailRow label="Account Number" value={accountNumber} />}
          {narration && <DetailRow label="Narration" value={narration} />}
          <DetailRow 
            label="Fee" 
            value={formatAmount(amount <= 5000 ? 10 : 50)} 
          />
          <DetailRow 
            label="Total Debit" 
            value={formatAmount(amount + (amount <= 5000 ? 10 : 50))} 
          />
        </View>

        <View style={styles.buttonsContainer}>
          <Button
            text="Cancel"
            onPress={onClose}
           // variant="secondary"
            style={styles.button}
            disabled={isLoading}
          />
          <Button
            text="Confirm Transfer"
            onPress={onConfirm}
            // variant="primary"
            style={styles.button}
          //  loading={isLoading}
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
  amountContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  amount: {
    fontSize: Typography.fontSize['3xl'],
    fontFamily: Typography.fontFamily.bold,
  },
  detailsContainer: {
    gap: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderRadius: 8,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
  },
  detailValue: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
});