import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExperienceScreen() {
  const router = useRouter();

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

        <Text style={styles.headerTitle}>
          Add Experience
        </Text>
      </View>

      {/* ================= CONTENT ================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <BlurView
          intensity={40}
          tint="light"
          style={styles.glassCard}
        >
          <Text style={styles.title}>
            Work History
          </Text>

          <Text style={styles.subtitle}>
            Highlight your professional experience.
          </Text>

          {/* ================= INPUTS ================= */}

          <TextInput
            style={styles.input}
            placeholder="Job Title"
            placeholderTextColor="#94A3B8"
          />

          <TextInput
            style={styles.input}
            placeholder="Company Name"
            placeholderTextColor="#94A3B8"
          />

          <TextInput
            style={styles.input}
            placeholder="Duration (e.g. Jan 2023 - Present)"
            placeholderTextColor="#94A3B8"
          />

          {/* ================= BUTTON ================= */}

          <Pressable style={styles.saveButton}>
            <Text style={styles.saveButtonText}>
              Save Experience
            </Text>
          </Pressable>
        </BlurView>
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

  /* ================= HEADER ================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.05)",

    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginLeft: 16,
  },

  /* ================= CONTENT ================= */

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  glassCard: {
    backgroundColor: "rgba(255,255,255,0.70)",

    borderRadius: 24,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",

    padding: 22,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 6,
    marginBottom: 22,
  },

  /* ================= INPUT ================= */

  input: {
    backgroundColor: "rgba(255,255,255,0.85)",

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "#E2E8F0",

    paddingVertical: 15,
    paddingHorizontal: 16,

    fontSize: 15,
    color: "#0F172A",

    marginBottom: 14,
  },

  /* ================= BUTTON ================= */

  saveButton: {
    backgroundColor: "#2563EB",

    paddingVertical: 16,

    borderRadius: 18,

    alignItems: "center",

    marginTop: 12,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});