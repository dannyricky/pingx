import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Image, ActivityIndicator } from "react-native";

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    // Navigate to Terms & Conditions after 7.4 seconds
    const timer = setTimeout(() => {
      navigation.replace("Terms"); // Terms = TermsAndConditionsScreen
    }, 7400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, alignItems: "center" }}>
        {/* Logo */}
        <Image
          source={require("../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Tagline */}
        <Text style={styles.tagline}>Scan • Connect • Chat</Text>

        {/* Spinner */}
        <ActivityIndicator
          size="large"
          color="#D4AF37"
          style={{ marginTop: 30 }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  tagline: {
    fontSize: 16,
    color: "#C71585", // Dark Pink
    letterSpacing: 1,
    textAlign: "center",
    fontWeight: "600",
  },
});
