import { Linking, Platform } from "react-native"
import * as WebBrowser from "expo-web-browser"

/**
 * Opens a URL either in the app's WebView or in the device's browser
 * @param {object} navigation - The navigation object
 * @param {string} url - The URL to open
 * @param {string} title - The title to display in the header (for in-app WebView)
 * @param {boolean} useInAppBrowser - Whether to use the in-app WebView (true) or external browser (false)
 */
export const openLink = async (navigation, url, title = "", useInAppBrowser = true) => {
  if (!url) return

  try {
    if (useInAppBrowser) {
      // Open in the app's WebView
      navigation.navigate("WebView", { url, title })
    } else {
      // Open in the device's browser
      if (Platform.OS === "ios" || Platform.OS === "android") {
        // Use Expo's WebBrowser for a better experience
        await WebBrowser.openBrowserAsync(url)
      } else {
        // Fallback to standard Linking API
        const canOpen = await Linking.canOpenURL(url)
        if (canOpen) {
          await Linking.openURL(url)
        } else {
          console.error(`Cannot open URL: ${url}`)
        }
      }
    }
  } catch (error) {
    console.error("Error opening link:", error)
  }
}
