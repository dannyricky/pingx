import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";

export default function TermsAndConditionsScreen({ navigation }) {
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);

  const canContinue = agreeTerms && agreePrivacy;

  return (
    <View style={styles.container}>
      {/* Logo at top */}
      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Header */}
      <Text style={styles.header}>Terms & Conditions</Text>

      {/* Scrollable terms */}
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.text}>
          Welcome to PingX! By using this app, you agree to the following terms
          and conditions.{"\n\n"}
          1. You are responsible for all connections, chats, and shared content
          within the app.{"\n\n"}
          2. You agree not to misuse the app, attempt hacking, reverse engineering,
          or disrupt its services.{"\n\n"}
          3. Personal information is stored securely, but you must keep your
          account credentials private.{"\n\n"}
          4. The app is intended for users 13 years and older.{"\n\n"}
          5. PingX is not liable for lost data, unauthorized access, or misuse by
          other users.{"\n\n"}
          6. You consent to our privacy practices as described in the Privacy Policy.
          {"\n\n"}
          7. All disputes will be governed by applicable laws of your region.
          {"\n\n"}
          Please read carefully and agree to continue using PingX.
        </Text>
      </ScrollView>

      {/* Checkboxes */}
      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgreeTerms(!agreeTerms)}
        >
          <View style={[styles.checkbox, agreeTerms && styles.checked]} />
          <Text style={styles.checkboxText}>I agree to the Terms & Conditions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAgreePrivacy(!agreePrivacy)}
        >
          <View style={[styles.checkbox, agreePrivacy && styles.checked]} />
          <Text style={styles.checkboxText}>I agree to the Privacy Policy</Text>
        </TouchableOpacity>
      </View>

      {/* Continue button */}
      <TouchableOpacity
        style={[styles.continueButton, !canContinue && styles.disabledButton]}
        onPress={() => {
          if (canContinue) {
            navigation.replace("Onboarding"); // Navigate directly to 4-slide onboarding
          }
        }}
        disabled={!canContinue}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF", // White background
    paddingHorizontal: 25,
    paddingTop: 50,
  },
  logo: {
    width: 130,
    height: 130,
    alignSelf: "center",
    marginBottom: 25,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#D4AF37", // Gold
    textAlign: "center",
    marginBottom: 20,
  },
  scrollContainer: {
    flex: 1,
    marginBottom: 25,
  },
  text: {
    fontSize: 16,
    color: "#111111", // Dark Black
    lineHeight: 26,
  },
  checkboxContainer: {
    marginBottom: 25,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#C71585", // Dark Pink
    marginRight: 12,
    borderRadius: 5,
  },
  checked: {
    backgroundColor: "#C71585", // Dark Pink fill
  },
  checkboxText: {
    fontSize: 16,
    color: "#111111",
    flexShrink: 1,
  },
  continueButton: {
    backgroundColor: "#D4AF37", // Gold
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
});
