import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Input } from "@/components/ui/TextInput";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "@/components/Button";
import { router } from "expo-router";
import { useToast } from "@/context/ToastContext";
import { Typography } from '@/constants/Typography';
import { Mail, ChevronLeft } from "lucide-react-native";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

type FormData = {
  email: string;
};

const ForgetPasswordPage = () => {
  const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const onSubmit = (data: FormData) => {
    console.log("Submitting email:", data);
    if (!data.email) {
      showToast("Email is required", "error", 5000);
      return;
    }
    try {
      showToast("Password reset link sent to your email. Please check your inbox", "success", 5000);
      router.push("/(auth)/forget-verify-phone");
    } catch (error: any) {
      console.log("error in forget password", error);
      showToast(error?.message || "An error occurred", "error", 5000);
    }
  };

  const onError = (formErrors: any) => {
    console.log("Form Validation Errors:", formErrors);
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

        {/* Email Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconWrapper}>
            <Mail size={48} color="#FFFFFF" strokeWidth={2.5} />
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Enter your email</Text>

        {/* Email Input */}
        <View style={styles.formContainer}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Email"
                value={value}
                onChangeText={onChange}
                placeholder="Enter your email"
                keyboardType="email-address"
                error={errors.email?.message}
                autoCapitalize="none"
                autoComplete="email"
              />
            )}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Continue Button */}
      <View style={styles.buttonContainer}>
        <Button text="Continue" onPress={handleSubmit(onSubmit, onError)} />
      </View>
    </View>
  );
};

export default ForgetPasswordPage;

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
  iconContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#FF9F43',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    color: '#000000',
    textAlign: 'center',
    marginBottom: 40,
  },
  formContainer: {
    marginBottom: 24,
  },
  buttonContainer: {
    paddingBottom: 32,
  },
})