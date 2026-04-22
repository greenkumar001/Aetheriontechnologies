import { TouchableOpacity, Text, StyleSheet } from "react-native"
import { COLORS } from "../constants"

const Button = ({ title, onPress, style, textStyle, primary = true }) => {
  return (
    <TouchableOpacity
      style={[styles.button, primary ? styles.primaryButton : styles.secondaryButton, style]}
      onPress={onPress}
    >
      <Text style={[styles.text, primary ? styles.primaryText : styles.secondaryText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
  primaryText: {
    color: COLORS.white,
  },
  secondaryText: {
    color: COLORS.primary,
  },
})

export default Button
