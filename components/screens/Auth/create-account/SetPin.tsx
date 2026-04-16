import { yupResolver } from "@hookform/resolvers/yup";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";


import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Typography } from "@/constants/Typography";
import { useTheme } from "@/hooks/useTheme";
import { Eye, EyeOff, Lock } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "@/components/Button";
import { Input } from "@/components/ui/TextInput";
import { useToast } from "@/context/ToastContext";

const schema = yup.object().shape({
  pin: yup
    .string()
    .required("PIN is required")
    .min(4, "PIN must be at least 4 digits")
    .max(6, "PIN cannot exceed 6 digits")
    .matches(/^\d+$/, "PIN must contain only numbers"),
  confirmPin: yup
    .string()
    .required("Please confirm your PIN")
    .oneOf([yup.ref("pin")], "PINs must match"),
});

type FormData = yup.InferType<typeof schema>;

const SetPin = () => {
    const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      pin: "",
      confirmPin: "",
    },
  });

  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log("Submitting form data:", data);
    if(!data.pin || !data.confirmPin) {
      showToast("Please fill in all fields", "error", 5000);
      return;
    }

    try {  
      const pinData = {
        pin: data.pin,
        confirmPin: data.confirmPin,
      };
        if(pinData) {
            router.push("/(tabs)/(home)");
        } else {
            router.replace("/(auth)/login");
        }

     

    

    } catch (error: any) {
      console.log("Set PIN error:", error);
      Alert.alert("Error", error.message || "Failed to set PIN");
    }
  };



  return (
    <View
      style={[styles.container]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Lock size={32} color={"#007AFF"} />
            </View>
            <Text style={[styles.title]}>
              Set Security PIN
            </Text>
            <Text style={[styles.subtitle]}>
              Create a secure PIN to protect your account
            </Text>
          </View>

          {/* Form */}
     
            <Controller
              control={control}
              name="pin"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.inputContainer}>
                  <Input
                    label="PIN"
                    placeholder="Enter 4-6 digit PIN"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    secureTextEntry={!showPin}
                    keyboardType="numeric"
                    maxLength={6}
                    autoCapitalize="none"
                    error={errors.pin?.message}
                    rightIcon={
                      <Pressable
                        onPress={() => setShowPin(!showPin)}
                        hitSlop={10}
                        style={styles.eyeIcon}
                      >
                        {showPin ? (
                          <EyeOff size={20} color={"#007AFF"} />
                        ) : (
                          <Eye size={20} color={"#007AFF"} />
                        )}
                      </Pressable>
                    }
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="confirmPin"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={styles.inputContainer}>
                  <Input
                    label="Confirm PIN"
                    placeholder="Confirm your PIN"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    secureTextEntry={!showConfirmPin}
                    keyboardType="numeric"
                    maxLength={6}
                    autoCapitalize="none"
                    error={errors.confirmPin?.message}
                    rightIcon={
                      <Pressable
                        onPress={() => setShowConfirmPin(!showConfirmPin)}
                        hitSlop={10}
                        style={styles.eyeIcon}
                      >
                        {showConfirmPin ? (
                          <EyeOff size={20} color={"#007AFF"} />
                        ) : (
                          <Eye size={20} color={"#007AFF"} />
                        )}
                      </Pressable>
                    }
                  />
                </View>
              )}
            />

  
            {/* Security Tips */}
            <View style={styles.securityTips}>
              <Text style={[styles.tipTitle]}>
                Security Tips:
              </Text>
              <Text style={[styles.tip]}>
                • Use 4-6 digits
              </Text>
              <Text style={[styles.tip]}>
                • Avoid obvious sequences like 1234
              </Text>
              <Text style={[styles.tip]}>
                • Don't use your birth year
              </Text>
            </View>

            {/* Submit Button */}
            <Button
              onPress={handleSubmit(onSubmit)}
              text={"Set PIN"}
              style={styles.submitButton}
            />
      
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  loadingText: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.medium,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    gap: 16,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(0, 122, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.fontSize["2xl"],
    textAlign: "center",
  },
  subtitle: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.fontSize.base,
    textAlign: "center",
    lineHeight: 20,
  },
  formCard: {
    padding: 24,
    gap: 16,
  },
  inputContainer: {
    marginBottom: 8,
  },
  eyeIcon: {
    padding: 4,
  },
  securityTips: {
    backgroundColor: "rgba(0, 0, 0, 0.03)",
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
  },
  tipTitle: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.fontSize.sm,
    marginBottom: 8,
  },
  tip: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.fontSize.sm,
    lineHeight: 18,
    marginBottom: 4,
  },
  errorText: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.fontSize.sm,
    textAlign: "center",
    marginVertical: 8,
  },
  submitButton: {
    marginTop: 8,
  },
});

export default SetPin;
