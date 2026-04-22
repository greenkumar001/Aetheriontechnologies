"use client"

import React from "react"

import { useState } from "react"
import { View, StyleSheet, ActivityIndicator, BackHandler } from "react-native"
import { WebView } from "react-native-webview"
import { useFocusEffect } from "@react-navigation/native"
import { COLORS } from "../constants"

const WebViewScreen = ({ route, navigation }) => {
  const { url, title } = route.params
  const [isLoading, setIsLoading] = useState(true)

  // Set the header title
  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: title || "Website",
    })
  }, [navigation, title])

  // Handle back button press for Android
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (webViewRef.current) {
          webViewRef.current.goBack()
          return true // Prevent default behavior (exit app)
        }
        return false // Let default behavior happen (exit screen)
      }

      BackHandler.addEventListener("hardwareBackPress", onBackPress)
      return () => BackHandler.removeEventListener("hardwareBackPress", onBackPress)
    }, []),
  )

  const webViewRef = React.useRef(null)

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: url }}
        style={styles.webview}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
})

export default WebViewScreen
