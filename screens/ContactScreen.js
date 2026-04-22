"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Linking } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS } from "../constants"
import Button from "../components/Button"
import Card from "../components/Card"

const ContactScreen = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    })
  }

  const handleSubmit = () => {
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert("Error", "Please fill in all required fields")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      Alert.alert("Error", "Please enter a valid email address")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      Alert.alert("Success", "Your message has been sent! We will get back to you soon.", [
        {
          text: "OK",
          onPress: () => {
            setFormData({
              name: "",
              email: "",
              phone: "",
              message: "",
            })
            setIsSubmitting(false)
          },
        },
      ])
    }, 1500)
  }

  const handleCall = () => {
    Linking.openURL("tel:+919145376420")
  }

  const handleEmail = () => {
    Linking.openURL("mailto:aetheriontechnologies@gmail.com")
  }

  const handleWhatsApp = () => {
    Linking.openURL("https://wa.me/919145376420")
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Contact Us</Text>
        <Text style={styles.headerSubtitle}>
          We're here to help. Reach out to our team with any questions or inquiries.
        </Text>
      </LinearGradient>

      {/* Contact Cards */}
      <View style={styles.cardsContainer}>
        <Card style={styles.contactCard}>
          <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
            <View style={[styles.iconContainer, { backgroundColor: COLORS.primary + "20" }]}>
              <Ionicons name="call" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Phone</Text>
              <Text style={styles.contactText}>+91 9145376420</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.darkGray} />
          </TouchableOpacity>
        </Card>

        <Card style={styles.contactCard}>
          <TouchableOpacity style={styles.contactItem} onPress={handleEmail}>
            <View style={[styles.iconContainer, { backgroundColor: COLORS.secondary + "20" }]}>
              <Ionicons name="mail" size={24} color={COLORS.secondary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>Email</Text>
              <Text style={styles.contactText}>aetheriontechnologies@gmail.com</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.darkGray} />
          </TouchableOpacity>
        </Card>

        <Card style={styles.contactCard}>
          <TouchableOpacity style={styles.contactItem} onPress={handleWhatsApp}>
            <View style={[styles.iconContainer, { backgroundColor: "#25D366" + "20" }]}>
              <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>WhatsApp</Text>
              <Text style={styles.contactText}>+91 9145376420</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.darkGray} />
          </TouchableOpacity>
        </Card>
      </View>

      {/* Contact Form */}
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Send us a message</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            value={formData.name}
            onChangeText={(text) => handleChange("name", text)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="Your email"
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(text) => handleChange("email", text)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="Your phone number"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text) => handleChange("phone", text)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Message *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="How can we help you?"
            multiline
            numberOfLines={4}
            value={formData.message}
            onChangeText={(text) => handleChange("message", text)}
          />
        </View>

        <Button
          title={isSubmitting ? "Sending..." : "Send Message"}
          onPress={handleSubmit}
          style={styles.submitButton}
          disabled={isSubmitting}
        />
      </View>

      {/* Business Hours */}
      <Card style={styles.hoursCard}>
        <View style={styles.hoursHeader}>
          <Ionicons name="time" size={24} color={COLORS.primary} />
          <Text style={styles.hoursTitle}>Business Hours</Text>
        </View>
        <View style={styles.hoursItem}>
          <Text style={styles.dayText}>Monday - Friday:</Text>
          <Text style={styles.timeText}>9:00 AM - 6:00 PM</Text>
        </View>
        <View style={styles.hoursItem}>
          <Text style={styles.dayText}>Saturday:</Text>
          <Text style={styles.timeText}>10:00 AM - 2:00 PM</Text>
        </View>
        <View style={styles.hoursItem}>
          <Text style={styles.dayText}>Sunday:</Text>
          <Text style={styles.timeText}>Closed</Text>
        </View>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    padding: 24,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    textAlign: "center",
    opacity: 0.9,
  },
  cardsContainer: {
    padding: 16,
  },
  contactCard: {
    marginBottom: 12,
    padding: 0,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  contactText: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
  formContainer: {
    padding: 16,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  submitButton: {
    marginTop: 8,
  },
  hoursCard: {
    margin: 16,
    marginTop: 0,
  },
  hoursHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  hoursTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },
  hoursItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  dayText: {
    fontSize: 14,
    fontWeight: "500",
  },
  timeText: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
})

export default ContactScreen
