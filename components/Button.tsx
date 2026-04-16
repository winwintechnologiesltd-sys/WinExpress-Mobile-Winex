import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import { forwardRef } from "react";
import { Typography } from "@/constants/Typography";

type ButtonProps = {
  text: string;
  style?: ViewStyle;
} & Omit<React.ComponentPropsWithoutRef<typeof Pressable>, 'style'>;

const Button = forwardRef<View | null, ButtonProps>(
  ({ text, style, ...pressableProps }, ref) => {
    return (
      <Pressable
        ref={ref}
        {...pressableProps}
        style={({ pressed }) => [
          styles.container,
          style,
          pressed && { opacity: 0.85 }
        ]}
        android_ripple={{ color: "rgba(255, 255, 255, 0.2)", radius: 20 }}
      >
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 40,
    height: 56,
    backgroundColor: "#1A1A1A",
  },
  text: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.bold,
    color: "#FFFFFF",
  },
});

export default Button;