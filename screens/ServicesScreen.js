"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, FlatList, ActivityIndicator } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import NetInfo from "@react-native-community/netinfo"
import { COLORS } from "../constants"
import Card from "../components/Card"
import Separator from "../components/Separator"
import { storeData, getData } from "../utils/storage"

const SERVICES_CACHE_KEY = "services_data"

const ServiceItem = ({ service }) => {
  return (
    <Card title={service.title} subtitle={service.description} style={styles.serviceCard}>
      <View style={styles.iconContainer}>
        <Ionicons name={service.icon} size={32} color={COLORS.primary} />
      </View>

      <Separator style={styles.separator} />

      <Text style={styles.detailsTitle}>Key Features:</Text>
      {service.details.map((detail, index) => (
        <View key={index} style={styles.detailItem}>
          <Ionicons name="checkmark-circle" size={16} color={COLORS.primary} />
          <Text style={styles.detailText}>{detail}</Text>
        </View>
      ))}
    </Card>
  )
}

const ServicesScreen = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [isOffline, setIsOffline] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchServices = async () => {
    setLoading(true)

    try {
      // Check network status
      const networkState = await NetInfo.fetch()
      setIsOffline(!networkState.isConnected)

      if (networkState.isConnected) {
        // In a real app, you would fetch from an API
        // For this example, we'll use the constants
        const { SERVICES } = require("../constants")

        // Store the fetched data in cache
        await storeData(SERVICES_CACHE_KEY, SERVICES)
        setServices(SERVICES)
        setLastUpdated(new Date().toLocaleString())
      } else {
        // If offline, try to load from cache
        const cachedData = await getData(SERVICES_CACHE_KEY)
        if (cachedData) {
          setServices(cachedData)
          setLastUpdated("Loaded from cache")
        } else {
          // No cached data available
          setServices([])
        }
      }
    } catch (error) {
      console.error("Error fetching services:", error)
      // Try to load from cache as fallback
      const cachedData = await getData(SERVICES_CACHE_KEY)
      if (cachedData) {
        setServices(cachedData)
        setLastUpdated("Loaded from cache")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()

    // Set up network listener
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(!state.isConnected)
      if (state.isConnected) {
        // Refresh data when coming back online
        fetchServices()
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Our Services</Text>
        <Text style={styles.headerSubtitle}>Comprehensive IT solutions tailored to your business needs</Text>
      </LinearGradient>

      {/* Offline Banner */}
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Ionicons name="cloud-offline" size={20} color="white" />
          <Text style={styles.offlineText}>You are offline. Some content may be outdated.</Text>
        </View>
      )}

      {/* Services List */}
      <View style={styles.servicesContainer}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Loading services...</Text>
          </View>
        ) : services.length > 0 ? (
          <>
            <FlatList
              data={services}
              renderItem={({ item }) => <ServiceItem service={item} />}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
            {lastUpdated && <Text style={styles.lastUpdatedText}>Last updated: {lastUpdated}</Text>}
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="alert-circle-outline" size={64} color={COLORS.lightGray} />
            <Text style={styles.emptyText}>No services available</Text>
            <Text style={styles.emptySubtext}>Please check your internet connection and try again.</Text>
          </View>
        )}
      </View>

      {/* Contact CTA */}
      <LinearGradient
        colors={[COLORS.primary + "20", COLORS.secondary + "20"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ctaContainer}
      >
        <Text style={styles.ctaTitle}>Need a Custom Solution?</Text>
        <Text style={styles.ctaText}>
          Contact us to discuss your specific requirements and how we can help you achieve your business goals.
        </Text>
      </LinearGradient>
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
  offlineBanner: {
    backgroundColor: "#ff6b6b",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  offlineText: {
    color: "white",
    marginLeft: 8,
    fontSize: 14,
  },
  servicesContainer: {
    padding: 16,
  },
  serviceCard: {
    marginBottom: 16,
  },
  iconContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  separator: {
    marginVertical: 12,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.darkGray,
    flex: 1,
  },
  ctaContainer: {
    padding: 24,
    margin: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  ctaText: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
  },
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.darkGray,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
  },
  lastUpdatedText: {
    fontSize: 12,
    color: COLORS.darkGray,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 16,
  },
})

export default ServicesScreen
