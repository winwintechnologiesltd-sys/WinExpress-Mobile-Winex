import { Pressable, StyleSheet, View } from 'react-native'
import React from 'react'
import Header from './components/Header'
import { Input } from '@/components/ui/TextInput'
import Button from '@/components/Button'
import * as yup from 'yup'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useToast } from '@/context/ToastContext'
import { router } from 'expo-router'
import { ChevronLeft } from "lucide-react-native"

const schema = yup.object().shape({
  address: yup.string().required("Address is required"),
});

type FormData = {
  address: string;
};

const AddressPage = () => {
    const { showToast } = useToast()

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
    if(!data.address) {
        showToast("Address is required", "error", 5000);
        return;
      }
      try {
        // @ts-ignore
        router.push("/(auth)/bvn")
      } catch (error: any) {
        console.log("error in address", error);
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
      {/* Back Button */}
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <ChevronLeft size={24} color="#000000" />
      </Pressable>

      <Header
        title="Enter your address"
      />

      <View style={styles.content}>

        <Controller
          control={control}
          name="address"
          render={({ field: { onChange, value } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              placeholder="Enter your address"
              error={errors.address?.message}
              multiline
            />
          )}
        />
      </View>
    <View style={styles.buttonsContainer}>
      <Button text='Continue' onPress={handleSubmit(onSubmit, onError)} style={styles.loginButton}/>
   </View>
    </View>
  )
}

export default AddressPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
    backButton: {
        paddingVertical: 16,
        paddingHorizontal: 4,
        marginBottom: 8,
      },
    content: {
        flex: 1,
       // justifyContent: 'center',
      },
        buttonsContainer: {
    marginVertical: 40,
  },
  loginButton: {
    alignItems: "center",
    marginTop: 20,
  },
})