"use client"

import { useState } from "react"
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS, PROJECTS } from "../constants"
import Card from "../components/Card"

const categories = ["All", "Software Development", "Design Services", "Digital Marketing"]

const PortfolioScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects =
    selectedCategory === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Our Portfolio</Text>
        <Text style={styles.headerSubtitle}>
          Explore our recent projects and see how we've helped businesses achieve their goals
        </Text>
      </LinearGradient>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <FlatList
          data={categories}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.categoryButton, selectedCategory === item && styles.selectedCategory]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.categoryText, selectedCategory === item && styles.selectedCategoryText]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        />
      </View>

      {/* Projects List */}
      <FlatList
        data={filteredProjects}
        renderItem={({ item }) => (
          <Card
            style={styles.projectCard}
            onPress={() =>
              navigation.navigate("ProjectDetail", {
                id: item.id,
                title: item.title,
                ...item,
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.projectImage} />
            <View style={styles.projectContent}>
              <Text style={styles.projectTitle}>{item.title}</Text>
              <Text style={styles.projectCategory}>{item.category}</Text>
              <Text style={styles.projectDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </Card>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.projectsList}
      />
    </View>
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
  categoryContainer: {
    marginVertical: 16,
  },
  categoryList: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
  },
  selectedCategory: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
  selectedCategoryText: {
    color: COLORS.white,
    fontWeight: "bold",
  },
  projectsList: {
    padding: 16,
    paddingBottom: 24,
  },
  projectCard: {
    padding: 0,
    overflow: "hidden",
  },
  projectImage: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  projectContent: {
    padding: 16,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  projectCategory: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
})

export default PortfolioScreen
