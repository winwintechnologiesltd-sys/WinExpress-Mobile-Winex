import { useTheme } from "@/hooks/useTheme";
import React, { forwardRef } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { Typography } from "@/constants/Typography";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    { label, error, leftIcon, rightIcon, containerStyle, style, ...props },
    ref
  ) => {
    const { colors } = useTheme();

    const inputStyles = StyleSheet.create({
      container: {
        marginVertical: 8,
      },
      label: {
        fontFamily: Typography.fontFamily.medium,
        fontSize: Typography.fontSize.sm,
        color: colors.text.body,
        marginBottom: 4,
      },
      inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.secondary.background,
        borderWidth: 1,
        borderColor: error ? colors.error.border : colors.gray["3"],
        paddingHorizontal: 12,
        minHeight: 50,
        borderRadius: 12,
      },
      input: {
        flex: 1,
        fontFamily: Typography.fontFamily.regular,
        fontSize: Typography.fontSize.base,
        color: colors.text.body,
        paddingVertical: 15,
      },
      error: {
        fontFamily: Typography.fontFamily.regular,
        fontSize: Typography.fontSize.sm,
        color: colors.error.text,
        marginTop: 4,
      },
      icon: {
        marginHorizontal: 4,
      },
    });

    return (
      <View style={[inputStyles.container, containerStyle]}>
        {label && <Text style={inputStyles.label}>{label}</Text>}
        <View style={inputStyles.inputContainer}>
          <TextInput
            ref={ref}
            style={[inputStyles.input, style]}
            placeholderTextColor={colors.text.helper}
            // value={props.value}
            // onChangeText={props.onChangeText}
            {...props}
          />
          {rightIcon && <View style={inputStyles.icon}>{rightIcon}</View>}
        </View>
        {error && <Text style={inputStyles.error}>{error}</Text>}
      </View>
    );
  }
);

Input.displayName = "Input";