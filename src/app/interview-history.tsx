import React from "react";

import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useRouter } from "expo-router";

/* ==========================================================
   Mock Data
========================================================== */

const mockData = [
  {
    id: "1",
    role: "Frontend Developer",
    date: "July 01, 2026",
    score: "88/100",
    status: "Excellent",
  },
  {
    id: "2",
    role: "Junior Web Dev",
    date: "June 25, 2026",
    score: "75/100",
    status: "Good",
  },
];

/* ==========================================================
   Main Component
========================================================== */

export default function InterviewHistory() {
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
          Interview History
        </Text>

      </View>

      {/* ================= History List ================= */}

      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.cardHeader}>

              <Text style={styles.role}>
                {item.role}
              </Text>

              <View style={styles.badge}>

                <Text style={styles.badgeText}>
                  {item.status}
                </Text>

              </View>

            </View>

            <Text style={styles.date}>
              {item.date}
            </Text>

            <View style={styles.footer}>

              <Text style={styles.scoreLabel}>
                Performance Score
              </Text>

              <Text style={styles.score}>
                {item.score}
              </Text>

            </View>

          </View>
        )}
      />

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

  listContent: {
    padding: 20,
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

  /* ================= History Card ================= */

  card: {
    backgroundColor: "#FFFFFF",

    padding: 16,
    marginBottom: 16,

    borderRadius: 16,

    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 8,
  },

  role: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,

    borderRadius: 6,

    backgroundColor: "#EFF6FF",
  },

  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2563EB",
  },

  date: {
    marginBottom: 12,

    fontSize: 13,
    color: "#6B7280",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",

    paddingTop: 12,

    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },

  scoreLabel: {
    fontSize: 13,
    color: "#6B7280",
  },

  score: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },

});