"use client"

import { useEffect } from "react"
import { StyleSheet, Image, Animated } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS } from "../constants"

const SplashScreen = ({ navigation }) => {
  const logoOpacity = new Animated.Value(0)
  const logoScale = new Animated.Value(0.5)

  useEffect(() => {
    // Animate logo appearance
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start()

    // Navigate to main app after splash screen
    const timer = setTimeout(() => {
      navigation.replace("MainApp")
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        <Image
          source={{
            uri: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg",
          }}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
  },
})

export default SplashScreen
