import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

export default function SkillsForm() {
  const [skill, setSkill] = useState("");

  return (
    <View style={styles.container}>
      {/* ================= TITLE ================= */}

      <Text style={styles.title}>
        Add Skills
      </Text>

      <Text style={styles.subtitle}>
        List the technical skills that define your profile.
      </Text>

      {/* ================= INPUT ================= */}

      <TextInput 
        style={styles.input} 
        placeholder="e.g. React Native, SQL, Python" 
        placeholderTextColor="#94A3B8"
        value={skill} 
        onChangeText={setSkill} 
      />

      {/* ================= ACTION ================= */}

      <Pressable style={styles.addButton}>
        <Text style={styles.buttonText}>
          Add Skill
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
    color: "#0F172A" 
  },

  /* ================= BUTTON ================= */

  addButton: { 
    marginTop: 16, 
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