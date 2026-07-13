import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { registerUser } from "../services/auth";

export default function SignupScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    // 1. Client-side validation
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      // 2. Call the service
      const response = await registerUser({
        full_name: fullName,
        email: email,
        password: password,
      });
      console.log("User registered successfully:", response.data);
      Alert.alert("Success", "Account created!");
      router.push("/login");
    } 
    catch (error: any) {
  console.log("========== SIGNUP ERROR ==========");

  console.log("Message:", error.message);
  console.log("Code:", error.code);
  console.log("Response:", error.response?.data);
  console.log("Status:", error.response?.status);

  console.error(error);

  Alert.alert(
    "Error",
    error.response?.data?.detail || error.message || "Signup failed."
  );
}
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subHeading}>Create your HireSense account</Text>

        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />
        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {/* Bind the function here */}
        <Pressable style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Create Account</Text>
        </Pressable>

        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>Already have an account?</Text>
          <Pressable onPress={() => router.push("/login")}>
            <Text style={styles.link}>Login</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

content: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 20,
},

  heading: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },

  subHeading: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 8,
    marginBottom: 30,
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#6B7280",
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
    fontSize: 14,
    maxWidth: 420,
    width: "100%",
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 18,
    width: "100%",
    maxWidth: 220,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },

  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  bottomText: {
    color: "#6B7280",
  },

  link: {
    color: "#2563EB",
    fontWeight: "700",
    marginLeft: 5,
  },
}
);