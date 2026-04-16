import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Input } from "@/components/ui/TextInput";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "@/components/Button";
import { router } from "expo-router";
import { useToast } from "@/context/ToastContext";
import { Typography } from '@/constants/Typography';
import { Eye, EyeOff, ChevronLeft } from "lucide-react-native";

const schema = yup.object().shape({
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

type FormData = {
  password: string;
  confirmPassword: string;
};

const ResetPassword = () => {
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const onSubmit = (data: FormData) => {
    console.log("Resetting password:", data);
    if (!data.password || !data.confirmPassword) {
      showToast("Please fill in all fields", "error", 5000);
      return;
    }
    if (data.password !== data.confirmPassword) {
      showToast("Passwords do not match", "error", 5000);
      return;
    }
    try {
      // TODO: Implement password reset logic
      showToast("Password changed successfully", "success", 5000);
      router.push("/(auth)/login");
    } catch (error: any) {
      console.log("error in reset password", error);
      showToast(error?.message || "An error occurred", "error", 5000);
    }
  };

  const onError = (formErrors: any) => {
    console.log("Form Validation Errors:", formErrors);

    // Get the first error message
    const firstError = Object.values(formErrors)?.[0] as any;
    const msg = firstError?.message || "Please fill in all required fields";

    showToast(msg, "error", 5000);
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* Back Button */}
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#000000" />
        </Pressable>

        {/* Title */}
        <Text style={styles.title}>Enter new password</Text>

        {/* Password Input */}
        <View style={styles.formContainer}>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Enter new password"
                value={value}
                onChangeText={onChange}
                placeholder="Enter password"
                secureTextEntry={!showPassword}
                error={errors.password?.message}
                autoCapitalize="none"
                autoComplete="password"
                rightIcon={
                  <Pressable onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <EyeOff size={20} color="gray" />
                    ) : (
                      <Eye size={20} color="gray" />
                    )}
                  </Pressable>
                }
              />
            )}
          />

          {/* Confirm Password Input */}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Confirm new password"
                value={value}
                onChangeText={onChange}
                placeholder="Confirm new password"
                secureTextEntry={!showConfirmPassword}
                error={errors.confirmPassword?.message}
                autoCapitalize="none"
                autoComplete="password"
                rightIcon={
                  <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                      <EyeOff size={20} color="gray" />
                    ) : (
                      <Eye size={20} color="gray" />
                    )}
                  </Pressable>
                }
              />
            )}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Change Password Button */}
      <View style={styles.buttonContainer}>
        <Button text="Change Password" onPress={handleSubmit(onSubmit, onError)} />
      </View>
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  backButton: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontFamily: Typography.fontFamily.bold,
    color: '#000000',
    marginBottom: 32,
  },
  formContainer: {
    marginBottom: 24,
  },
  buttonContainer: {
    paddingBottom: 32,
  },
})