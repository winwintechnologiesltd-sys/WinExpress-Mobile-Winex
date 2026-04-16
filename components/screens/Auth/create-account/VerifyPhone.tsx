import { Pressable, StyleSheet, Text, View, Platform } from 'react-native'
import React from 'react'
import Header from './components/Header'
import { Typography } from '@/constants/Typography'
import Button from '@/components/Button';
import { router, useLocalSearchParams } from 'expo-router';
import { useToast } from '@/context/ToastContext';
import * as yup from "yup";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from '@/components/ui/TextInput';
import { ChevronLeft } from "lucide-react-native";
import { useDispatch } from 'react-redux';
import { SendOtpRequest } from '@/types/otp';


const schema = yup.object().shape({
  otp: yup.string().required("OTP is required").matches(/^\d+$/, "OTP must contain only numbers"),
  
});

type FormData = {
  otp: string;
};

interface VerifyPhoneNumberProps {
  phoneNumber: string;
}

const VerifyPhoneNumber = ({ phoneNumber }: VerifyPhoneNumberProps) => {
    const { showToast } = useToast();

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
      } = useForm<FormData>({
        resolver: yupResolver(schema),
        mode: "onSubmit",
      });
  
  // Mask the phone number to show only last 4 digits
  const maskedPhone = phoneNumber
    ? `*******${phoneNumber.slice(-4)}`
    : '*******XXXX';

    const onSubmit = async (data: FormData) => {
      if(data.otp.length !== 6) {
        showToast("OTP must be 6 digits", "error", 5000);
        return;
      }

      if (!phoneNumber) {
        showToast("Phone number is missing", "error", 5000);
        return;
      }
        // Handle verification
        console.log("Verifying OTP:", data.otp);
    
        try {
          const otpData: SendOtpRequest = {
            otp: data.otp,
            phone: phoneNumber,
            type: "200",
          }
        } catch (error: any) {
          console.log("Verify OTP error:", error);
          showToast(error, "error", 5000);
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

      <Header title="Verify your phone number" />
      <Text style={styles.helperText}>Please provide the OTP sent to this phone number {maskedPhone}</Text>

    <Controller
          control={control}
         name="otp"
          render={({ field: { onChange, value } }) => (
            <Input
             // label="OTP"
              value={value}
              onChangeText={onChange}
              placeholder="xxx - xxx"
              keyboardType="number-pad"
              maxLength={6}
              error={errors.otp?.message}
            />
          )}
        />

      <Text>Didn’t get the code? Resend</Text>
    </View>

    <View style={styles.buttonsContainer}>
       <Button text='Continue' onPress={handleSubmit(onSubmit, onError)} style={styles.loginButton}/>
    </View>
    </View>
  )
}


export default VerifyPhoneNumber

const styles = StyleSheet.create({
container: {
  flex: 1,
},
content: {
flex: 1,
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


