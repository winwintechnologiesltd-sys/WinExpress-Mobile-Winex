import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import Header from "./components/Header";
import { Input } from "@/components/ui/TextInput";
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "@/components/Button";
import { Eye, EyeOff, ChevronLeft } from "lucide-react-native";
import { useTheme } from "@/hooks/useTheme";
import { router, useRouter } from "expo-router";
import { useToast } from "@/context/ToastContext";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useDispatch, useSelector } from "react-redux";
import { SignUpCredentials } from "@/types/signup";

// -----------------------------
// SCHEMA (cleaned + production-grade)
// -----------------------------
const schema = yup.object().shape({
  firstname: yup.string().required("First Name is required"),
  lastname: yup.string().required("Last Name is required"),
  middlename: yup.string().required("Middle Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phoneNumber: yup
    .string()
    .matches(/^\d{10,15}$/, "Invalid phone number")
    .required("Phone Number is required"),
  // password: yup.string().required("Password is required"),
  bvn: yup.string().required("BVN is required"),
  address: yup.string().required("Address is required"),
});

type FormData = {
  firstname: string;
  lastname: string;
  middlename: string;
  email: string;
  phoneNumber: string;
  // password: string;
  bvn: string;
  address: string;
};

const CreateAccount = () => {
  const { showToast } = useToast();
  const router = useRouter();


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

  // -----------------------------
  // SUCCESS HANDLER
  // -----------------------------


const onSubmit = async (formData: FormData) => {
  console.log("Submitting form data:", formData);

  if(!formData.firstname || !formData.lastname || !formData.email || !formData.phoneNumber || !formData.bvn) {
    showToast("Please fill in all fields", "error", 5000);
    return;
  }

  try {
    setIsLoading(true);

    // Map form data to API payload
    const signupPayload: SignUpCredentials = {
      FirstName: formData.firstname,
      MiddleName: formData.middlename,
      LastName: formData.lastname,
      BVN: formData.bvn,
      PhoneNumber: formData.phoneNumber,
      Email: formData.email,
      Address: formData.address,
      Consent: "YES",
      HashData: "", // Will be generated in service
      Timestamp: "", // Will be generated in service
      Nonce: "", // Will be generated in service
    };


 
  } catch (error: any) {
    console.log("Signup error response:", error);
    showToast(error, "error", 5000);
  } finally {
    setIsLoading(false);
  }
};
  // -----------------------------
  // VALIDATION ERROR HANDLER
  // -----------------------------
  const onError = (formErrors: any) => {
    console.log("Form Validation Errors:", formErrors);

    const msg =
      Object.values(formErrors)?.[0]?.message ||
      "Please fill in all required fields";

    showToast(msg, "error", 5000);
  };

  // -----------------------------
  // LOADING UI
  // -----------------------------
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <LoadingSpinner />
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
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

        <Header title="Let’s get started" />

        {/* FIRST NAME */}
        <Controller
          control={control}
          name="firstname"
          render={({ field: { onChange, value } }) => (
            <Input
              label="First Name"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your first name"
              keyboardType="default"
              maxLength={20}
              error={errors.firstname?.message}
              autoCapitalize="words"
            />
          )}
        />

        {/* LAST NAME */}
        <Controller
          control={control}
          name="lastname"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Last Name"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your last name"
              keyboardType="default"
              maxLength={20}
              error={errors.lastname?.message}
              autoCapitalize="words"
            />
          )}
        />

              {/* MIDDLE NAME */}
              <Controller
          control={control}
          name="middlename"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Middle Name"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your middle name"
              keyboardType="default"
              maxLength={20}
              error={errors.middlename?.message}
              autoCapitalize="words"
            />
          )}
        />

        {/* EMAIL */}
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

        {/* ADDRESS */}
        <Controller
          control={control}
          name="address"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Address"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your address"
              error={errors.address?.message}
              autoCapitalize="words"
            />
          )}
        />

          {/* PHONE NUMBER */}
        <Controller
          control={control}
          name="phoneNumber"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Phone Number"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              maxLength={15}
              error={errors.phoneNumber?.message}
              autoCapitalize="none"
              autoComplete="tel"
            />
          )}
        />

          {/* BVN */}
        <Controller
          control={control}
          name="bvn"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Bvn"
              value={value}
              onChangeText={onChange}
              placeholder="Enter your BVN"
              keyboardType="phone-pad"
              maxLength={11}
              error={errors.bvn?.message}
              autoCapitalize="none"
              autoComplete="tel"
            />
          )}
        />

        {/* PASSWORD */}
        {/* <Controller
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
              rightIcon={
                <Pressable onPress={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? (
                    <EyeOff size={20} color="gray" />
                  ) : (
                    <Eye size={20} color="gray" />
                  )}
                </Pressable>
              }
            />
          )}
        /> */}

      

        <View style={styles.buttonsContainer}>
          <Button
            text="Continue"
            onPress={handleSubmit(onSubmit, onError)}
            disabled={isLoading}
            style={styles.loginButton}
          />
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/(auth)/login")}
        >
          <Text>
            Have an account already? <Text>Login</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

export default CreateAccount;

// --------------------------------
// STYLES
// --------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  backButton: {
    //paddingVertical: 16,
    paddingHorizontal: 4,
   //marginBottom: 8,
  },
  buttonsContainer: {
    marginVertical: 20,
  },
  loginButton: {
    alignItems: "center",
    marginTop: 10,
  },
   header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
});


