import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  ActivityIndicator,
  Alert,
  StyleSheet,
  View,
  Pressable,
} from "react-native";
import { BlurView } from "expo-blur";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import api from "@/services/api";
import { getToken } from "@/services/token";

interface ATSResponse {
  analysis: string;
}

export default function ATSAnalysisPage() {
  const router = useRouter();
  const { resumeId } = useLocalSearchParams();

  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resumeId) {
      runAnalysis();
    }
  }, [resumeId]);

  const runAnalysis = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        Alert.alert("Error", "User not logged in.");
        return;
      }

      const response = await api.post<ATSResponse>(
        "/analyze-ats",
        {
          resume_id: Array.isArray(resumeId)
            ? Number(resumeId[0])
            : Number(resumeId),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAnalysis(response.data.analysis);
    } catch (error: any) {
      console.log("========== ATS ERROR ==========");
      console.log("Message:", error.message);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);

      Alert.alert(
        "Analysis Failed",
        error.response?.data?.detail ||
          error.message ||
          "Unable to analyze resume."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#0F172A"
          />
        </Pressable>

        <Text style={styles.headerTitle}>ATS Analysis</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#2563EB" />
        ) : analysis ? (
          <BlurView intensity={40} tint="light" style={styles.glassCard}>
            <Text style={styles.analysisText}>{analysis}</Text>
          </BlurView>
        ) : (
          <Text style={styles.emptyText}>No analysis available.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  glassCard: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  analysisText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#374151",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: "#64748B",
    marginTop: 40,
  },
/* ================= HEADER ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#FFFFFF",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  headerSpacer: {
    width: 42,
  },
});