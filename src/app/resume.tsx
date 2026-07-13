import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, Alert, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import * as WebBrowser from 'expo-web-browser';
import axios from "axios";
import { uploadResume } from "@/services/resume";
import { getToken } from "@/services/token";

const API_URL = "http://192.168.0.102:8000";
const router = useRouter();
const handleAnalyze = (id: any) => {
  router.push({
    pathname: '/ats-report', // Ensure this matches your file name in the app folder
    params: { resumeId: id }
  });
};

export default function ResumePage() {
  const router = useRouter();
  const [currentResume, setCurrentResume] = useState<any | null>(null);
  const [resumeHistory, setResumeHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchResumeData = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      if (!token) return;
      const response = await axios.get(`${API_URL}/resume/list`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Explicitly set the data
      setCurrentResume(response.data.current);
      setResumeHistory(response.data.history || []);
    } catch (error) {
      console.log("Resume fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumeData();
  }, []);

const handleViewResume = async (fileUrl: string | undefined) => {
  if (!fileUrl) return Alert.alert("Error", "Resume file URL not found.");

  const normalizedPath = fileUrl.replace(/\\/g, '/');

  const cleanPath = normalizedPath.startsWith('/') ? normalizedPath : `/${normalizedPath}`;
  
  const fullUrl = cleanPath.startsWith("http") ? cleanPath : `${API_URL}${cleanPath}`;
  
  console.log("Opening URL:", fullUrl); // Debug: Check this in your browser console

  try {
    await WebBrowser.openBrowserAsync(fullUrl);
  } catch (error) {
    Alert.alert("Error", "Could not open resume.");
  }
};

  const handleUploadResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
      });
      if (result.canceled) return;

      await uploadResume(result.assets[0]);
      await fetchResumeData(); // Refresh list from server to ensure state consistency
      Alert.alert("Success", "Resume saved successfully!");
    } catch (error: any) {
      Alert.alert("Upload Failed", error.message || "Server Error");
    }
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#2563EB" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>My Resume</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <BlurView intensity={40} tint="light" style={styles.glassCard}>
          {currentResume ? (
            <>
              <Text style={styles.sectionHeader}>📄 Current Resume</Text>
              <Text style={styles.title}>{currentResume.name || "My Resume"}</Text>
              <Text style={styles.subtitle}>Uploaded: {new Date(currentResume.uploaded_at).toLocaleDateString()}</Text>
              <View style={styles.buttonGroup}>
                <Pressable style={styles.primaryButton} onPress={() => handleViewResume(currentResume.file_url)}>
                  <Text style={styles.primaryButtonText}>View Resume</Text>
                </Pressable>
                <Pressable style={styles.secondaryButton} onPress={handleUploadResume}>
                  <Text style={styles.secondaryButtonText}>Upload New Version</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.title}>No Resume Uploaded</Text>
              <Pressable style={styles.uploadButton} onPress={handleUploadResume}>
                <Text style={styles.uploadButtonText}>Upload Resume</Text>
              </Pressable>
            </>
          )}
        </BlurView>

        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Resume History</Text>
          {resumeHistory.map((item, index) => (
            <Pressable key={item.id || index} onPress={() => handleViewResume(item.file_url)}>
              <View style={styles.historyItem}>
                <Ionicons name="document-text-outline" size={24} color="#64748B" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.historyName}>
                    {item.file_url ? item.file_url.split('/').pop() : "Unnamed File"}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* ================= CONTAINER ================= */

  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  /* ================= HEADER ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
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

  /* ================= CONTENT ================= */

  content: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  glassCard: {
    padding: 24,
    borderRadius: 24,

    backgroundColor: "rgba(255,255,255,0.72)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },

  /* ================= CURRENT RESUME ================= */

  sectionHeader: {
    marginBottom: 12,

    fontSize: 13,
    fontWeight: "600",

    color: "#64748B",

    textTransform: "uppercase",
    letterSpacing: 1,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },

  /* ================= BUTTONS ================= */

  buttonGroup: {
    marginTop: 24,
    gap: 12,
  },

  primaryButton: {
    height: 50,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 14,
    backgroundColor: "#2563EB",

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },

  primaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  secondaryButton: {
    height: 50,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 14,
    backgroundColor: "#EEF2FF",
  },

  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2563EB",
  },

  uploadButton: {
    marginTop: 24,
    height: 52,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 14,
    backgroundColor: "#2563EB",

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },

  uploadButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  /* ================= HISTORY ================= */

  historyContainer: {
    marginTop: 24,
    marginBottom: 20,

    padding: 20,

    borderRadius: 24,
    backgroundColor: "#FFFFFF",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },

  historyTitle: {
    marginBottom: 18,

    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  historyItem: {
    flexDirection: "row",
    alignItems: "center",

    paddingVertical: 14,
  },

  historyName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
});