import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ForgotPasswordScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!username && !email) {
      Alert.alert("Error", "Please enter your username or email.");
      return;
    }
    // Simulate backend check
    Alert.alert(
      "Request Sent",
      "If your account is valid, the admin will send an OTP to unlock your account."
    );
    // TODO: Send data to backend/admin
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Forgot Your Password?</Text>
      <Text style={styles.subtitle}>
        Enter your username or email. If your account is valid, the admin will send an OTP to unlock your account.
      </Text>

      <View style={styles.inputWrapper}>
        <Ionicons name="person-outline" size={22} color="#C71585" />
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#999999"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="mail-outline" size={22} color="#C71585" />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginTop: 20}}>
        <Text style={styles.backText}>Back to Login</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 30, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", color: "#D4AF37", textAlign: "center", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#111111", textAlign: "center", marginBottom: 30, lineHeight: 22 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 15,
  },
  input: { marginLeft: 8, fontSize: 16, color: "#111111", flex: 1 },
  submitButton: { backgroundColor: "#C71585", paddingVertical: 16, borderRadius: 12, alignItems: "center", marginTop: 10 },
  submitText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  backText: { fontSize: 16, fontWeight: "600", color: "#D4AF37", textAlign: "center" },
});
