import React, { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
} from "react-native";

import { loginUser } from "../services/auth";
import { saveToken } from "@/services/token";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    console.log("LOGIN STARTED");

    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }

    try {
      console.log("Sending request...");

      // Use your auth service instead of axios directly
      const response = await loginUser({
        email,
        password,
      });

      console.log("Success");
      console.log(response.data);

      console.log("Saving token...");
      await saveToken(response.data.access_token);
      console.log("Token saved.");

      Alert.alert("Success", "Login Successful!");

      router.replace("/home");
    } catch (error: any) {
      console.log("========== LOGIN ERROR ==========");
      console.log("Message:", error.message);
      console.log("Code:", error.code);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);
      console.log("Full Error:", error);

      Alert.alert(
        "Login Failed",
        error.response?.data?.detail ||
          error.message ||
          "Something went wrong."
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Heading */}
        <Text style={styles.heading}>Welcome Back</Text>

        <Text style={styles.subHeading}>
          Sign in to continue your career journey
        </Text>

        {/* Email */}
        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        {/* Forgot Password */}
        <Pressable onPress={() => router.push("/forgot-password")} style={styles.forgotPasswordContainer}>
          <Text style={styles.forgotPassword}>
            Forgot Password?
          </Text>
        </Pressable>

        {/* Login Button */}
        <Pressable style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>
            Login
          </Text>
        </Pressable>

        {/* Bottom Text */}
        <View style={styles.bottomContainer}>
          <Text style={styles.bottomText}>
            Don't have an account?
          </Text>

          <Pressable onPress={() => router.push("/signup")}>
            <Text style={styles.signupText}>
              Sign Up
            </Text>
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
    paddingHorizontal: 25,
    alignItems: "center",
  },

  heading: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
  },

  subHeading: {
    fontSize: 16,
    color: "#64748B",
    marginBottom: 35,
    textAlign: "center",
  },

  input: {
    width: "100%",
    maxWidth: 420,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },

  forgotPasswordContainer: {
    width: "100%",
    maxWidth: 420,
    alignItems: "flex-end",
    marginBottom: 25,
  },

  forgotPassword: {
    color: "#2563EB",
    fontSize: 14,
  },

  loginButton: {
    width: "100%",
    maxWidth: 220,
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  bottomText: {
    color: "#64748B",
    fontSize: 15,
  },

  signupText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 5,
  },
});