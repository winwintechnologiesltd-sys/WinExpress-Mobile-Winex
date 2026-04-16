import { Pressable, StyleSheet, Text, View } from "react-native";
import { forwardRef } from "react";
import { Typography } from "@/constants/Typography";

type ButtonProps = {
  text: string;
} & React.ComponentPropsWithoutRef<typeof Pressable>;

const Button2 = forwardRef<View | null, ButtonProps>(
  ({ text, ...pressableProps }, ref) => {
    return (
      <Pressable
        ref={ref}
        {...pressableProps}
        style={({ pressed }) => [styles.container, pressed && { opacity: 0.7, }]}
        android_ripple={{ color: "rgba(0, 0, 0, 0.05)", radius: 20 }}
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
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  text: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.bold,
    color: "#1A1A1A",
  },
});

export default Button2;