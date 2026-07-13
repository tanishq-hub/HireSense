import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

export default function SkillsPage() {
  const router = useRouter();
  const [skill, setSkill] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Add Skills</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <BlurView intensity={40} tint="light" style={styles.glassCard}>
          <Text style={styles.title}>Your Skills</Text>
          <Text style={styles.subtitle}>List the technical skills that define your profile.</Text>

          {/* Input Area */}
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="e.g. React Native, SQL, Python"
              placeholderTextColor="#94A3B8"
              value={skill}
              onChangeText={setSkill}
            />
            <Pressable style={styles.addButton}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* Skill Chips */}
          <View style={styles.chipsContainer}>
            <SkillChip label="JavaScript" />
            <SkillChip label="TypeScript" />
            <SkillChip label="Figma" />
          </View>
        </BlurView>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ============================================================
   SUBCOMPONENTS
   ============================================================ */

function SkillChip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
      <Ionicons name="close-circle" size={16} color="#64748B" style={{ marginLeft: 6 }} />
    </View>
  );
}

/* ============================================================
   STYLES
   ============================================================ */

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F5F7FB" 
  },

  header: { 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 20 
  },

  headerTitle: { 
    fontSize: 20, 
    fontWeight: "700", 
    color: "#0F172A", 
    marginLeft: 16 
  },

  backButton: { 
    padding: 8, 
    borderRadius: 12, 
    backgroundColor: "rgba(0,0,0,0.05)" 
  },

  content: { 
    padding: 20 
  },

  glassCard: { 
    backgroundColor: "rgba(255,255,255,0.7)", 
    borderWidth: 1, 
    borderColor: "rgba(255,255,255,0.5)", 
    borderRadius: 24, 
    padding: 20 
  },

  title: { 
    fontSize: 22, 
    fontWeight: "700", 
    color: "#0F172A" 
  },

  subtitle: { 
    fontSize: 14, 
    color: "#64748B", 
    marginTop: 4, 
    marginBottom: 20 
  },

  inputWrap: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 20 
  },

  input: { 
    flex: 1, 
    backgroundColor: "rgba(255,255,255,0.8)", 
    borderRadius: 16, 
    padding: 14, 
    borderWidth: 1, 
    borderColor: "#E2E8F0", 
    fontSize: 15 
  },

  addButton: { 
    marginLeft: 10, 
    backgroundColor: "#2563EB", 
    padding: 14, 
    borderRadius: 16 
  },

  chipsContainer: { 
    flexDirection: "row", 
    flexWrap: "wrap", 
    gap: 10 
  },

  chip: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#E2E8F0", 
    paddingHorizontal: 14, 
    paddingVertical: 8, 
    borderRadius: 20 
  },

  chipText: { 
    fontSize: 14, 
    fontWeight: "600", 
    color: "#334155" 
  },
});