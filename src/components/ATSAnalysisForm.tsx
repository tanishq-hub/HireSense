import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ATSAnalysisForm() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resume Upload</Text>
      <Text style={styles.subtitle}>Upload your resume to begin the ATS analysis.</Text>
      
      <Pressable style={styles.uploadBox}>
        <Ionicons name="cloud-upload-outline" size={40} color="#2563EB" />
        <Text style={styles.uploadText}>Tap to upload PDF</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 8 },
  subtitle: { fontSize: 15, color: "#64748B", marginBottom: 20 },
  uploadBox: { height: 200, borderWidth: 2, borderStyle: 'dashed', borderColor: "#CBD5E1", borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  uploadText: { marginTop: 10, color: "#64748B" }
});