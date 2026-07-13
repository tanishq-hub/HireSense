import { useEffect } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  View,
  Image,
  Text,
  ActivityIndicator,
} from "react-native";
import * as SecureStore from "expo-secure-store";
export default function SplashScreen() {

useEffect(() => {
  const checkLogin = async () => {
    try {
      const token = await SecureStore.getItemAsync("access_token");

      setTimeout(() => {
        if (token) {
          router.replace("/home");
        } else {
          router.replace("/login");
        }
      }, 2500);

    } catch (error) {
      console.log(error);
      router.replace("/login");
    }
  };

  checkLogin();
}, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Logo */}
        {/*
        <Image
          source={require("../../assets/images/hire-sense.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        */}

        {/* App Name */}
        <Text style={styles.title}>HireSense</Text>

        {/* Tagline */}
        <Text style={styles.subtitle}>
          Your AI Career Companion
        </Text>

        {/* Loading */}
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logo: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#123C7B",
  },

  subtitle: {
    fontSize: 18,
    color: "#4B6FA5",
    marginTop: 8,
    textAlign: "center",
  },

  loader: {
    marginTop: 50,
  },
});