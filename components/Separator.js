import { View, StyleSheet } from "react-native"
import { COLORS } from "../constants"

const Separator = ({ style }) => {
  return <View style={[styles.separator, style]} />
}

const styles = StyleSheet.create({
  separator: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 16,
  },
})

export default Separator
