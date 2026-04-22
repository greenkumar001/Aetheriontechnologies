"use client"

import { useState } from "react"
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Switch } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { COLORS } from "../constants"
import Card from "../components/Card"

// Sample notifications data
const NOTIFICATIONS = [
  {
    id: "1",
    title: "New Project Added",
    message: "Check out our latest e-commerce project in the portfolio section.",
    date: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    title: "Special Offer",
    message: "Get 20% off on all web development services this month.",
    date: "1 day ago",
    read: true,
  },
  {
    id: "3",
    title: "Maintenance Notice",
    message: "Our servers will be under maintenance on Sunday from 2-4 AM.",
    date: "3 days ago",
    read: true,
  },
  {
    id: "4",
    title: "New Blog Post",
    message: "Read our latest article on 'The Future of Mobile App Development'.",
    date: "1 week ago",
    read: true,
  },
]

const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState(NOTIFICATIONS)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((notification) => notification.id !== id))
  }

  const renderNotification = ({ item }) => (
    <Card style={[styles.notificationCard, !item.read && styles.unreadCard]}>
      <View style={styles.notificationHeader}>
        <View style={styles.titleContainer}>
          {!item.read && <View style={styles.unreadDot} />}
          <Text style={styles.notificationTitle}>{item.title}</Text>
        </View>
        <Text style={styles.notificationDate}>{item.date}</Text>
      </View>
      <Text style={styles.notificationMessage}>{item.message}</Text>
      <View style={styles.notificationActions}>
        {!item.read && (
          <TouchableOpacity style={styles.actionButton} onPress={() => markAsRead(item.id)}>
            <Ionicons name="checkmark-circle-outline" size={18} color={COLORS.primary} />
            <Text style={styles.actionText}>Mark as read</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.actionButton} onPress={() => deleteNotification(item.id)}>
          <Ionicons name="trash-outline" size={18} color={COLORS.primary} />
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </Card>
  )

  return (
    <View style={styles.container}>
      <View style={styles.settingsCard}>
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Push Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: COLORS.lightGray, true: COLORS.primary + "80" }}
            thumbColor={notificationsEnabled ? COLORS.primary : "#f4f3f4"}
          />
        </View>
      </View>

      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.notificationsList}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="notifications-off-outline" size={64} color={COLORS.lightGray} />
          <Text style={styles.emptyText}>No notifications</Text>
          <Text style={styles.emptySubtext}>You don't have any notifications at the moment.</Text>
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
  settingsCard: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingText: {
    fontSize: 16,
  },
  notificationsList: {
    padding: 16,
  },
  notificationCard: {
    marginBottom: 12,
  },
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  notificationDate: {
    fontSize: 12,
    color: COLORS.darkGray,
  },
  notificationMessage: {
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 12,
  },
  notificationActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
  },
  actionText: {
    fontSize: 12,
    color: COLORS.primary,
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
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
})

export default NotificationsScreen
