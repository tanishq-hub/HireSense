import React from "react";

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useRouter } from "expo-router";

export default function ResumeVsJD() {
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
          Resume vs JD Analysis
        </Text>

      </View>

      {/* ================= Content ================= */}

      <View style={styles.content}>

        <Text style={styles.contentText}>
          Upload your resume and the Job Description to compare
          skills, identify missing keywords, and calculate your
          Job Match Score.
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
    backgroundColor: "#F5F7FB",
    padding: 20,
  },

  /* ================= Header ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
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
    paddingHorizontal: 20,
  },

  contentText: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 24,
  },

});