import { View, Text, StyleSheet, ScrollView, Image } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS, TEAM_MEMBERS } from "../constants"
import Card from "../components/Card"
import Separator from "../components/Separator"
import Button from "../components/Button"

const AboutScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>About Us</Text>
        <Text style={styles.headerSubtitle}>Learn more about AETHERION TECHNOLOGIES and our mission</Text>
      </LinearGradient>

      {/* Company Overview */}
      <View style={styles.section}>
        <View style={styles.companyContainer}>
          <Image
            source={{
              uri: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg",
            }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.companyName}>AETHERION TECHNOLOGIES</Text>
        </View>

        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.paragraph}>
          Founded by Greenkumar Bisen, AETHERION TECHNOLOGY began with a vision to bridge the gap between technology and
          business needs. What started as a small consulting firm has grown into a comprehensive IT solutions provider,
          helping businesses of all sizes navigate the digital landscape.
        </Text>
        <Text style={styles.paragraph}>
          Our journey has been defined by innovation, dedication, and a relentless pursuit of excellence. We've built a
          team of experts who share our passion for technology and our commitment to delivering exceptional results for
          our clients.
        </Text>
      </View>

      <Separator />

      {/* Our Values */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Values</Text>
        <Text style={styles.sectionSubtitle}>The principles that guide everything we do</Text>

        <View style={styles.valuesContainer}>
          <Card style={styles.valueCard}>
            <View style={styles.valueIconContainer}>
              <Ionicons name="flash" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.valueTitle}>Innovation</Text>
            <Text style={styles.valueDescription}>
              We embrace new technologies and creative solutions to solve complex problems.
            </Text>
          </Card>

          <Card style={styles.valueCard}>
            <View style={styles.valueIconContainer}>
              <Ionicons name="trophy" size={32} color={COLORS.secondary} />
            </View>
            <Text style={styles.valueTitle}>Excellence</Text>
            <Text style={styles.valueDescription}>
              We strive for excellence in everything we do, from code quality to client service.
            </Text>
          </Card>

          <Card style={styles.valueCard}>
            <View style={styles.valueIconContainer}>
              <Ionicons name="people" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.valueTitle}>Collaboration</Text>
            <Text style={styles.valueDescription}>
              We believe in the power of teamwork and partnership with our clients.
            </Text>
          </Card>

          <Card style={styles.valueCard}>
            <View style={styles.valueIconContainer}>
              <Ionicons name="time" size={32} color={COLORS.secondary} />
            </View>
            <Text style={styles.valueTitle}>Reliability</Text>
            <Text style={styles.valueDescription}>We deliver on our promises and stand behind our work.</Text>
          </Card>
        </View>
      </View>

      <Separator />

      {/* Our Team */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Leadership</Text>
        <Text style={styles.sectionSubtitle}>Meet the team driving our vision forward</Text>

        <View style={styles.teamContainer}>
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.id} style={styles.teamCard}>
              <Image source={{ uri: member.image }} style={styles.teamMemberImage} />
              <Text style={styles.teamMemberName}>{member.name}</Text>
              <Text style={styles.teamMemberRole}>{member.role}</Text>
              <Text style={styles.teamMemberBio}>{member.bio}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* CTA */}
      <LinearGradient
        colors={[COLORS.primary + "20", COLORS.secondary + "20"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ctaContainer}
      >
        <Text style={styles.ctaTitle}>Ready to Work With Us?</Text>
        <Text style={styles.ctaText}>Let's transform your business with innovative technology solutions.</Text>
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
  section: {
    padding: 24,
  },
  companyContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginBottom: 16,
  },
  companyName: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 24,
  },
  paragraph: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 22,
    marginBottom: 16,
  },
  valuesContainer: {
    marginTop: 16,
  },
  valueCard: {
    marginBottom: 16,
    alignItems: "center",
  },
  valueIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  valueTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  valueDescription: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
  },
  teamContainer: {
    marginTop: 16,
  },
  teamCard: {
    marginBottom: 16,
    alignItems: "center",
  },
  teamMemberImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  teamMemberName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  teamMemberRole: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 8,
  },
  teamMemberBio: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: "center",
  },
  ctaContainer: {
    margin: 24,
    padding: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  ctaTitle: {
    fontSize: 20,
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

export default AboutScreen
