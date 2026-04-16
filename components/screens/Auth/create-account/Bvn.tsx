import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from './components/Header'
import { Typography } from '@/constants/Typography'
import Button from '@/components/Button';
import { router } from 'expo-router';
import { useToast } from '@/context/ToastContext';
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from '@/components/ui/TextInput';
import { useTheme } from '@/hooks/useTheme';
import { ChevronLeft } from "lucide-react-native";

const schema = yup.object().shape({
  bvn: yup.string().required("BVN is required"),
});

type FormData = {
  bvn: string;
};


const BvnPage = () => {
    const { showToast } = useToast()
    const { colors } = useTheme();

    const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const onSubmit = (data: FormData) => {
    console.log("Submitting form data:", data);
    if(!data.bvn) {
        showToast("BVN is required", "error", 5000);
        return;
      }
      try {
        // @ts-ignore
        router.push("/(auth)/login")
      } catch (error: any) {
        console.log("error in bvn", error);
        showToast(error?.message || "An error occurred", "error", 5000);
      }
  }

  const onError = (formErrors: any) => {
    console.log("Form Validation Errors:", formErrors);
    const firstError = Object.values(formErrors)?.[0] as any;
    const msg = firstError?.message || "Please fill in all required fields";
    showToast(msg, "error", 5000);
  };
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Back Button */}
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#000000" />
        </Pressable>

        <Header title="Enter your BVN" />
        <Text style={styles.helperText}>Pease enter your BVN to verify your identity</Text>
        <Controller
          control={control}
          name="bvn"
          render={({ field: { onChange, value } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              placeholder="212 XXX XXX XXX"
              error={errors.bvn?.message}
              keyboardType="number-pad"
              maxLength={16}
            />
          )}
        />

        <Text style={{color: colors.secondary.orange, paddingVertical: 10}}>Dial *565*0# to check your BVN</Text>
      </View>
    <View style={styles.buttonsContainer}>
      <Button text='Continue' onPress={handleSubmit(onSubmit, onError)} style={styles.loginButton}/>
   </View>
    </View>
  )
}

export default BvnPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
      },
    content: {
        flex: 1,
       // justifyContent: 'center',
      },
      backButton: {
        paddingVertical: 16,
        paddingHorizontal: 4,
        marginBottom: 8,
      },
      helperText: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.regular,
        color: "#58514D",
        marginBottom: 10,
      },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#E6E7E6",
    marginVertical: 10,
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.fontSize.base,
    paddingHorizontal: 10,
  },

  buttonsContainer: {
    marginVertical: 40,
  },
  loginButton: {
    alignItems: "center",
    marginTop: 20,
  },
})