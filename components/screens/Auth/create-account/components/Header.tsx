import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Typography } from '@/constants/Typography'
import { Colors } from '@/constants/Color'


interface Props {
  title: string
}

const Header = ({ title }: Props) => {
  return (
    <View style={styles.container}>
    <Text style={styles.backText}>{title}</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    container: {
      //  paddingHorizontal: 10,
        paddingTop: 10,
      },
    backText: {
        fontSize: Typography.fontSize["2xl"],
        fontFamily: Typography.fontFamily.medium,
        fontWeight: Typography.fontWeight.medium,
        color: Colors.text.title,
        marginBottom: 10,
      },
})


