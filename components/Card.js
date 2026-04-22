import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { COLORS } from "../constants"

const Card = ({ title, subtitle, children, onPress, style }) => {
  const CardComponent = onPress ? TouchableOpacity : View

  return (
    <CardComponent style={[styles.card, style]} onPress={onPress} activeOpacity={0.8}>
      {title && <Text style={styles.title}>{title}</Text>}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </CardComponent>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
})

export default Card
