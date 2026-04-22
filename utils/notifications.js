import * as Notifications from "expo-notifications"
import * as Device from "expo-device"
import Constants from "expo-constants"
import { Platform } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
})

// Register for push notifications
export const registerForPushNotifications = async () => {
  let token

  if (Device.isDevice) {
    // Check if we already have permission
    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    let finalStatus = existingStatus

    // If we don't have permission, ask for it
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync()
      finalStatus = status
    }

    // If we still don't have permission, return
    if (finalStatus !== "granted") {
      console.log("Failed to get push token for push notification!")
      return null
    }

    // Get the token
    token = (
      await Notifications.getExpoPushTokenAsync({
        projectId: Constants.expoConfig?.extra?.eas?.projectId,
      })
    ).data

    // Store the token
    await AsyncStorage.setItem("pushToken", token)
  } else {
    console.log("Must use physical device for Push Notifications")
  }

  // Set up notification channels for Android
  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    })
  }

  return token
}

// Schedule a local notification
export const scheduleLocalNotification = async (title, body, data = {}, seconds = 5) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data,
    },
    trigger: { seconds },
  })
}

// Cancel all scheduled notifications
export const cancelAllNotifications = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync()
}

// Add notification listeners
export const addNotificationListeners = (onNotification, onNotificationResponse) => {
  const notificationListener = Notifications.addNotificationReceivedListener(onNotification)

  const responseListener = Notifications.addNotificationResponseReceivedListener(onNotificationResponse)

  return { notificationListener, responseListener }
}

// Remove notification listeners
export const removeNotificationListeners = (listeners) => {
  Notifications.removeNotificationSubscription(listeners.notificationListener)
  Notifications.removeNotificationSubscription(listeners.responseListener)
}
