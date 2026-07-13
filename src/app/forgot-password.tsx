import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
} from "react-native";

export default function ForgotPasswordScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.heading}>Forgot Password?</Text>

        <Text style={styles.subHeading}>
          Enter your email address and we'll send you a password reset link.
        </Text>

        <View style={styles.form}>
          <TextInput
            placeholder="Email Address"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            keyboardType="email-address"
          />

<Pressable
  style={styles.button}
  onPress={() => {
    alert("Password reset link has been sent to your email.");
    router.replace("/login");
  }}
>
  <Text style={styles.buttonText}>
    Send Reset Link
  </Text>
</Pressable>

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 34,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },

  subHeading: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 35,
    maxWidth: 420,
  },

  form: {
    width: "100%",
    maxWidth: 420,
  },

  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2563EB",
    width: "100%",
    maxWidth: 420,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  bottomText: {
    color: "#6B7280",
    fontSize: 15,
  },

  link: {
    color: "#2563EB",
    fontWeight: "700",
    marginLeft: 5,
    fontSize: 15,
  },
});