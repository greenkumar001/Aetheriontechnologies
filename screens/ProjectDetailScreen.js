import { View, Text, StyleSheet, ScrollView, Image } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS } from "../constants"
import Button from "../components/Button"
import Card from "../components/Card"
import Separator from "../components/Separator"

const ProjectDetailScreen = ({ route, navigation }) => {
  const { title, category, image, description, details, features, results } = route.params

  return (
    <ScrollView style={styles.container}>
      {/* Project Image */}
      <Image source={{ uri: image }} style={styles.projectImage} />

      {/* Project Info */}
      <View style={styles.contentContainer}>
        <Text style={styles.projectTitle}>{title}</Text>
        <Text style={styles.projectCategory}>{category}</Text>
        <Text style={styles.projectDescription}>{description}</Text>

        <Separator />

        {/* Project Details */}
        <Text style={styles.sectionTitle}>Project Overview</Text>
        <Text style={styles.detailsText}>{details}</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoText}>Project Duration: 3 months</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="people-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoText}>
              Client: {category === "Software Development" ? "TechCorp Inc." : "BrandMasters LLC"}
            </Text>
          </View>
        </View>

        {/* Features */}
        <Text style={styles.sectionTitle}>Key Features</Text>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}

        <Separator />

        {/* Results */}
        <Card style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Results</Text>
          <Text style={styles.resultsText}>{results}</Text>
        </Card>

        {/* CTA */}
        <LinearGradient
          colors={[COLORS.primary + "20", COLORS.secondary + "20"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.ctaContainer}
        >
          <Text style={styles.ctaTitle}>Ready for Similar Results?</Text>
          <Text style={styles.ctaText}>Let's discuss how we can help you achieve your business goals.</Text>
          <Button title="Contact Us" onPress={() => navigation.navigate("Contact")} style={styles.ctaButton} />
        </LinearGradient>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  projectImage: {
    width: "100%",
    height: 250,
  },
  contentContainer: {
    padding: 24,
  },
  projectTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  projectCategory: {
    fontSize: 16,
    color: COLORS.primary,
    marginBottom: 12,
  },
  projectDescription: {
    fontSize: 16,
    color: COLORS.darkGray,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 16,
  },
  detailsText: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 22,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    padding: 16,
    marginVertical: 16,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.darkGray,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  featureText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.darkGray,
    flex: 1,
  },
  resultsCard: {
    marginVertical: 16,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  resultsText: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 22,
  },
  ctaContainer: {
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    alignItems: "center",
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
    marginBottom: 16,
  },
  ctaButton: {
    minWidth: 200,
  },
})

export default ProjectDetailScreen
