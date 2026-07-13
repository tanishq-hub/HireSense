import React from "react";

import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useRouter } from "expo-router";

/* ==========================================================
   Main Component
========================================================== */

export default function SavedJobs() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= Header ================= */}

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/home");
            }
          }}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#0F172A"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Saved Jobs
        </Text>

      </View>

      {/* ================= Content ================= */}

      <View style={styles.content}>

        <View style={styles.iconBox}>

          <Ionicons
            name="bookmark-outline"
            size={64}
            color="#94A3B8"
          />

        </View>

        <Text style={styles.title}>
          Coming Soon!
        </Text>

        <Text style={styles.subtitle}>
          We're working on a feature to help you save your
          favorite jobs. Stay tuned for future updates.
        </Text>

      </View>

    </SafeAreaView>
  );
}

/* ==========================================================
   Styles
========================================================== */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  /* ================= Header ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },

  headerTitle: {
    marginLeft: 16,
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  /* ================= Content ================= */

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },

  iconBox: {
    marginBottom: 24,
    opacity: 0.5,
  },

  title: {
    marginBottom: 12,
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },

});