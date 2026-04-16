import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Input } from "@/components/ui/TextInput";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "@/components/Button";
import { Eye, EyeOff, ChevronLeft } from "lucide-react-native";
import { useTheme } from "@/hooks/useTheme";
import { router } from "expo-router";
import { useToast } from "@/context/ToastContext";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import Header from '../create-account/components/Header';
import { Typography } from '@/constants/Typography';
import { Ionicons } from "@expo/vector-icons";

// -----------------------------
// SCHEMA (cleaned + production-grade)
// -----------------------------
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

type FormData = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const { showToast } = useToast();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { colors } = useTheme();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const onSubmit = async (data: FormData) => {
    console.log("Submitting form data:", data);
    if(!data.email || !data.password) {
        showToast("Please fill in all fields", "error", 5000);
        return;
      }
      try {
        // @ts-ignore
        router.push("/(tabs)/(home)")
      } catch (error: any) {
        console.log("error in login", error);
        showToast(error?.message || "An error occurred", "error", 5000);
      }
  }

  const onError = (formErrors: any) => {
    console.log("Form Validation Errors:", formErrors);

    const msg =
      Object.values(formErrors)?.[0]?.message ||
      "Please fill in all required fields";

    showToast(msg, "error", 5000);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        {/* Back Button */}
      <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text.title} />
          </TouchableOpacity>
        </View>

        <Header title="Welcome Back" />
        <View style={{marginVertical: 20}}>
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
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Password"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your password"
              keyboardType="default"
              secureTextEntry={!showConfirm}
              error={errors.password?.message}
              autoCapitalize="none"
              autoComplete="password"
              rightIcon={ <Pressable onPress={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? (
                    <EyeOff size={20} color="gray" />
                  ) : (
                    <Eye size={20} color="gray" />
                  )}
                </Pressable>
              }
            />
          )}
        />
        <Text style={styles.forgotPassword} onPress={() => router.push("/(auth)/forget-password")}>Forgot Password? </Text>
    </View>
          </KeyboardAvoidingView>


    <View style={styles.buttonsContainer}>
        <Button
          text="Login"
          onPress={handleSubmit(onSubmit, onError)}
          disabled={isLoading}
          style={styles.loginButton}
        />
      </View>
    </View>
  )
}

export default LoginPage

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
    marginBottom: 8,
  },
  buttonsContainer: {
    marginVertical: 40,
  },
  loginButton: {
    alignItems: "center",
    marginTop: 20,
  },
  forgotPassword: {
    color: "#58514D",
    textAlign: "left",
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    fontWeight: Typography.fontWeight.regular,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
})