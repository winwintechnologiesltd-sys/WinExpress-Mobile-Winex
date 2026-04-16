import { StyleSheet, Text, View, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Typography } from '@/constants/Typography'
import { Colors } from '@/constants/Color'
import { Controller } from 'react-hook-form'
import { Input } from '@/components/ui/TextInput'
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from '@/components/Button'

const schema = yup.object().shape({
  accountNumber: yup.string().required("Account Number is required"),
  remarks: yup.string().required("Remarks is required"),
});

type FormData = {
  accountNumber: string;
  remarks: string;
};

const SendMoney = () => {
  const router = useRouter()
  const [accountName, setAccountName] = React.useState('')
  const [bank, setBank] = React.useState('')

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
    if(!data.accountNumber || !data.remarks || !accountName || !bank) {
        return;
      }
      try {
        // @ts-ignore
        router.push("/transfer/amount-input");
      } catch (error: any) {
        console.log("error in send money", error);
      }
  }

  return (
    <View style={styles.container}> 
        <Header 
        title="Send Money" 
        showBackButton={false}
        titleAlignment="center"
        rightComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        }
        showBorderBottom={true}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.content}>
            <Text   style={styles.title}>Send Money</Text>

{/* Account Number  */}
        <Controller
          control={control}
          name="accountNumber"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Account Number"
              value={value}
              onChangeText={onChange}
              placeholder="Enter account number"
              keyboardType="number-pad"
              error={errors.accountNumber?.message}
            />
          )}
        />

        {/* Bank List */}

        <TouchableOpacity style={styles.accountNameButton} onPress={() => setBank('GTB')}>
            <Text   style={styles.accountNameText}>{bank ? bank : 'Select Bank'}</Text>
        </TouchableOpacity>


        {/* Account Name */}

        <TouchableOpacity style={styles.accountNameButton} onPress={() => setAccountName('Chris Olabamiji')}>
            <Text   style={styles.accountNameText}>{accountName ? accountName : 'Account Name'}</Text>
        </TouchableOpacity>
    


        {/* Remarks */}
        <Controller
          control={control}
          name="remarks"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Remarks"
              value={value}
              onChangeText={onChange}
              placeholder="Add Notes"
              multiline
              error={errors.remarks?.message}
            />
          )}
        />



        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
      <Button  text="Continue" onPress={handleSubmit(onSubmit)} />

      </View>


      </KeyboardAvoidingView>
    </View>
  )
}

export default SendMoney

const styles = StyleSheet.create({
    container: {
        flex: 1,
      },
      scrollView: {
        flex: 1,
      },
      content: {
        paddingHorizontal: 5,
        paddingTop: 10,
        paddingBottom: 10,
      },
      keyboardView: {
        flex: 1,
      },
      title: {
        fontSize: Typography.fontSize.lg,
        fontFamily: Typography.fontFamily.bold, 
        color: Colors.text.title,
        marginBottom: 8,
      },
      buttonContainer: {
        paddingHorizontal: 10,
        paddingBottom: 30,
      },
      accountNameButton: {
        backgroundColor: Colors.gray[4],
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 17,
        marginBottom: 16,
        marginTop: 10,
    
      },
      accountNameText: {
        fontSize: Typography.fontSize.base,
        fontFamily: Typography.fontFamily.regular,
        color: Colors.text.body,
      },
})