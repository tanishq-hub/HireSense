import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

export default function EducationForm() {
  const [degree, setDegree] = useState("");
  const [college, setCollege] = useState("");

  return (
    <View style={styles.container}>
      {/* ================= TITLE ================= */}

      <Text style={styles.title}>
        Academic Background
      </Text>

      <Text style={styles.subtitle}>
        Add your educational qualifications.
      </Text>

      {/* ================= INPUTS ================= */}

      <TextInput 
        style={styles.input} 
        placeholder="Degree Name" 
        placeholderTextColor="#94A3B8"
        value={degree} 
        onChangeText={setDegree} 
      />

      <TextInput 
        style={styles.input} 
        placeholder="University / College" 
        placeholderTextColor="#94A3B8"
        value={college} 
        onChangeText={setCollege} 
      />

      <TextInput 
        style={styles.input} 
        placeholder="Graduation Year" 
        placeholderTextColor="#94A3B8"
      />

      {/* ================= ACTION ================= */}

      <Pressable style={styles.addButton}>
        <Text style={styles.buttonText}>
          Save Education
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
 /* ================= CONTAINER ================= */
  container: { 
    flex: 1 
  },

  title: { 
    fontSize: 24, 
    fontWeight: "800", 
    color: "#0F172A", 
    marginBottom: 8 
  },

  subtitle: { 
    fontSize: 15, 
    color: "#64748B", 
    marginBottom: 20 
  },

  /* ================= INPUT ================= */

  input: { 
    backgroundColor: "#FFFFFF", 
    padding: 16, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: "#E2E8F0", 
    fontSize: 15, 
    color: "#0F172A",
    marginBottom: 14,
  },

  /* ================= BUTTON ================= */

  addButton: { 
    marginTop: 10, 
    backgroundColor: "#64748B", 
    padding: 16, 
    borderRadius: 16, 
    alignItems: 'center' 
  },

  buttonText: { 
    color: "#FFFFFF", 
    fontWeight: "700" 
  },
});