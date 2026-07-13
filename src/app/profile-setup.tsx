import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ATSAnalysisForm from "@/components/ATSAnalysisForm";
import EducationForm from "@/components/Education";
import ExperienceForm from "@/components/Experience";
import SkillsForm from "@/components/SkillsForm";

const STEPS = ["Resume/ATS", "Skills", "Education", "Experience"];

export default function ProfileSetup() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.replace("/profile");
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderContent = () => {
    switch (currentStep) {
      case 0: return <ATSAnalysisForm />;
      case 1: return <SkillsForm />;
      case 2: return <EducationForm />;
      case 3: return <ExperienceForm />;
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#0F172A" />
        </Pressable>
        <Text style={styles.stepTitle}>Step {currentStep + 1} of {STEPS.length}</Text>
      </View>

      {/* ================= CONTENT ================= */}
      <ScrollView style={styles.content}>{renderContent()}</ScrollView>

      {/* ================= FOOTER ================= */}
      <View style={styles.footer}>
        {/* Previous Button (Hidden on first step) */}
        {currentStep > 0 && (
          <Pressable style={[styles.button, styles.prevButton]} onPress={handlePrevious}>
            <Text style={styles.prevButtonText}>Previous</Text>
          </Pressable>
        )}

        {/* Next/Finish Button */}
        <Pressable 
          style={[styles.button, styles.nextButton, currentStep === 0 && { flex: 1 }]} 
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>
            {currentStep === STEPS.length - 1 ? "Finish & Analyze" : "Next"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },
  header: { flexDirection: "row", padding: 20, alignItems: "center", justifyContent: "space-between" },
  stepTitle: { fontWeight: "700", color: "#64748B" },
  content: { flex: 1, padding: 20 },
  
  /* Footer & Buttons */
  footer: { flexDirection: "row", padding: 20, gap: 12 },
  button: { flex: 1, padding: 18, borderRadius: 16, alignItems: "center" },
  
  prevButton: { backgroundColor: "#E2E8F0" },
  prevButtonText: { color: "#475569", fontWeight: "700", fontSize: 16 },
  
  nextButton: { backgroundColor: "#2563EB" },
  nextButtonText: { color: "#FFF", fontWeight: "700", fontSize: 16 },
});