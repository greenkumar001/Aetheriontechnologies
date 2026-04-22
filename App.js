"use client"

import { StatusBar } from "expo-status-bar"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { NavigationContainer } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { Ionicons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import NetInfo from "@react-native-community/netinfo"
import Toast from "react-native-toast-message"

// Import screens
import SplashScreen from "./screens/SplashScreen"
import HomeScreen from "./screens/HomeScreen"
import ServicesScreen from "./screens/ServicesScreen"
import PortfolioScreen from "./screens/PortfolioScreen"
import ProjectDetailScreen from "./screens/ProjectDetailScreen"
import ContactScreen from "./screens/ContactScreen"
import AboutScreen from "./screens/AboutScreen"
import LoginScreen from "./screens/LoginScreen"
import ProfileScreen from "./screens/ProfileScreen"
import NotificationsScreen from "./screens/NotificationsScreen"
import WebViewScreen from "./screens/WebViewScreen"

// Create navigators
const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()
const PortfolioStack = createNativeStackNavigator()
const ProfileStack = createNativeStackNavigator()

// Define Colors
const COLORS = {
  primary: "#007BFF",
  secondary: "#6c757d",
  success: "#28a745",
  danger: "#dc3545",
  warning: "#ffc107",
  info: "#17a2b8",
  light: "#f8f9fa",
  dark: "#343a40",
}

// Portfolio stack navigator
function PortfolioStackScreen() {
  return (
    <PortfolioStack.Navigator>
      <PortfolioStack.Screen name="PortfolioList" component={PortfolioScreen} options={{ headerShown: false }} />
      <PortfolioStack.Screen
        name="ProjectDetail"
        component={ProjectDetailScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </PortfolioStack.Navigator>
  )
}

// Profile stack navigator
function ProfileStackScreen() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} options={{ headerShown: false }} />
      <ProfileStack.Screen name="Notifications" component={NotificationsScreen} />
    </ProfileStack.Navigator>
  )
}

// Main tab navigator
function MainTabNavigator() {
  const [isConnected, setIsConnected] = useState(true)

  // Monitor network connectivity
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected)
      if (!state.isConnected) {
        Toast.show({
          type: "info",
          text1: "You're offline",
          text2: "Some features may be limited",
          position: "bottom",
        })
      } else if (state.isConnected) {
        Toast.show({
          type: "success",
          text1: "You're back online",
          position: "bottom",
        })
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline"
          } else if (route.name === "Services") {
            iconName = focused ? "list" : "list-outline"
          } else if (route.name === "Portfolio") {
            iconName = focused ? "briefcase" : "briefcase-outline"
          } else if (route.name === "Contact") {
            iconName = focused ? "mail" : "mail-outline"
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline"
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "gray",
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="Portfolio" component={PortfolioStackScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
      <Tab.Screen name="Profile" component={ProfileStackScreen} />
    </Tab.Navigator>
  )
}

export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if it's the first launch
    AsyncStorage.getItem("alreadyLaunched").then((value) => {
      if (value === null) {
        AsyncStorage.setItem("alreadyLaunched", "true")
        setIsFirstLaunch(true)
      } else {
        setIsFirstLaunch(false)
      }
      setIsLoading(false)
    })
  }, [])

  if (isLoading) {
    return null // Or a loading indicator
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="MainApp" component={MainTabNavigator} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="About" component={AboutScreen} />
          <Stack.Screen
            name="WebView"
            component={WebViewScreen}
            options={({ route }) => ({
              title: route.params?.title || "Website",
              headerShown: true,
            })}
          />
        </Stack.Navigator>
        <Toast />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
