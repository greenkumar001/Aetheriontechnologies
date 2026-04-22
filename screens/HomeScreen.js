import { View, Text, StyleSheet, Image, ScrollView, Dimensions } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS, SERVICES } from "../constants"
import Button from "../components/Button"
import Card from "../components/Card"
import Separator from "../components/Separator"
import WebsiteButton from "../components/WebsiteButton"

const { width } = Dimensions.get("window")

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroContainer}
      >
        <View style={styles.heroContent}>
          <Image
            source={{
              uri: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg",
            }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.heroTitle}>AETHERION TECHNOLOGIES</Text>
          <Text style={styles.heroSubtitle}>Innovate. Disrupt. Dominate.</Text>
          <View style={styles.buttonContainer}>
            <Button title="Get Started" onPress={() => navigation.navigate("Contact")} style={styles.button} />
            <Button
              title="Our Services"
              onPress={() => navigation.navigate("Services")}
              primary={false}
              style={styles.button}
            />
            <WebsiteButton navigation={navigation} style={{ marginTop: 16 }} />
          </View>
        </View>
      </LinearGradient>

      {/* Services Preview */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Our Services</Text>
        <Text style={styles.sectionSubtitle}>
          We provide comprehensive IT solutions to help your business grow and succeed in the digital landscape.
        </Text>

        <View style={styles.servicesContainer}>
          {SERVICES.slice(0, 3).map((service) => (
            <Card
              key={service.id}
              title={service.title}
              subtitle={service.description}
              onPress={() => navigation.navigate("Services")}
              style={styles.serviceCard}
            >
              <View style={styles.iconContainer}>
                <Ionicons name={service.icon} size={24} color={COLORS.primary} />
              </View>
            </Card>
          ))}
        </View>

        <Button
          title="View All Services"
          onPress={() => navigation.navigate("Services")}
          style={styles.viewAllButton}
        />
      </View>

      <Separator />

      {/* About Preview */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>About Us</Text>
        <Text style={styles.sectionSubtitle}>
          Founded by Greenkumar Bisen, AETHERION TECHNOLOGY is a forward-thinking IT company dedicated to delivering
          innovative solutions.
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>150+</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>80+</Text>
            <Text style={styles.statLabel}>Clients</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5+</Text>
            <Text style={styles.statLabel}>Years</Text>
          </View>
        </View>

        <Button title="Learn More" onPress={() => navigation.navigate("About")} style={styles.viewAllButton} />
      </View>

      <Separator />

      {/* Contact CTA */}
      <LinearGradient
        colors={[COLORS.primary + "20", COLORS.secondary + "20"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ctaContainer}
      >
        <Text style={styles.ctaTitle}>Ready to Transform Your Business?</Text>
        <Text style={styles.ctaSubtitle}>
          Contact us today to discuss how we can help you achieve your business goals.
        </Text>
        <Button title="Contact Us" onPress={() => navigation.navigate("Contact")} style={styles.ctaButton} />
      </LinearGradient>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  heroContainer: {
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  heroContent: {
    alignItems: "center",
    paddingVertical: 40,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 24,
    opacity: 0.9,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  button: {
    marginHorizontal: 8,
    minWidth: 140,
  },
  sectionContainer: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
    marginBottom: 24,
  },
  servicesContainer: {
    marginBottom: 16,
  },
  serviceCard: {
    marginBottom: 16,
  },
  iconContainer: {
    marginTop: 8,
    alignItems: "flex-end",
  },
  viewAllButton: {
    alignSelf: "center",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 24,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.darkGray,
  },
  ctaContainer: {
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  ctaSubtitle: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
    marginBottom: 24,
  },
  ctaButton: {
    minWidth: 200,
  },
})

export default HomeScreen
