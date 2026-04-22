"use client"

import { View, StyleSheet, TouchableOpacity, Text, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { COLORS } from "../constants"
import { openLink } from "../utils/linkHandler"

const WebsiteButton = ({ navigation, style }) => {
  const handleOpenWebsite = () => {
    Alert.alert(
      "Open Website",
      "How would you like to open the website?",
      [
        {
          text: "In App",
          onPress: () => openLink(navigation, "https://aetheriontech.com", "Aetherion Technologies", true),
        },
        {
          text: "External Browser",
          onPress: () => openLink(navigation, "https://aetheriontech.com", "Aetherion Technologies", false),
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ],
      { cancelable: true },
    )
  }

  return (
    <TouchableOpacity style={[styles.button, style]} onPress={handleOpenWebsite}>
      <View style={styles.buttonContent}>
        <Ionicons name="globe-outline" size={20} color={COLORS.white} style={styles.icon} />
        <Text style={styles.buttonText}>Visit Website</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    marginRight: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
})

export default WebsiteButton
