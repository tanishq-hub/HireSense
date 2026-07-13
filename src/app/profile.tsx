import { getProfile } from "@/services/user";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const router = useRouter();
 const [activeTab, setActiveTab] = useState<"home" | "explore" | "profile">("profile");

const [user, setUser] = useState<{
  name: string;
  email: string;
} | null>(null);

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const response = await getProfile();

      setUser({
        name: response.data.name,
        email: response.data.email,
      });
    } catch (error) {
      console.log("Failed to fetch profile:", error);
    }
  };

  fetchProfile();
}, []);

  const handleMenuPress = (itemId: string) => {
    if (itemId === "logout") {
      Platform.OS === "web"
        ? window.confirm("Are you sure?") && router.replace("/login")
        : Alert.alert("Logout", "Are you sure?", [
          { text: "Cancel" },
          { text: "Logout", style: "destructive", onPress: () => router.replace("/login") },
        ]);
    } else {
      router.push(`/${itemId}` as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ================= HEADER ================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <BlurView intensity={40} tint="light" style={styles.glassCard}>
         <View style={styles.profileHeaderRow}>
  <View style={styles.profileAvatar}>
    <Text style={styles.profileAvatarText}>
      {user?.name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase() || "U"}
    </Text>
  </View>

  <View style={styles.profileInfo}>
    <Text style={styles.profileName}>
      {user?.name || "Loading..."}
    </Text>

    <Text style={styles.profileEmail}>
      {user?.email || ""}
    </Text>
  </View>
</View>

          <Pressable
            style={styles.wizardButton}
            onPress={() => router.push("/profile-setup")}
          >
            <Ionicons name="sparkles-outline" size={18} color="#FFFFFF" />
            <Text style={styles.wizardButtonText}>Complete Your Profile</Text>
          </Pressable>

          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Profile Completed</Text>
              <Text style={styles.progressValue}>60%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: "60%" }]} />
            </View>
          </View>
        </BlurView>

        {/* ================= MENU ================= */}

        <View style={styles.menuSection}>
          <BlurView intensity={40} tint="light" style={styles.menuCard}>
            <Pressable style={styles.menuItem} onPress={() => handleMenuPress("ats-history")}>
              <Ionicons name="analytics-outline" size={22} color="#64748B" />
              <Text style={styles.menuItemLabel}>ATS History</Text>
            </Pressable>

            <Pressable style={styles.menuItem} onPress={() => handleMenuPress("interview-history")}>
              <Ionicons name="mic-outline" size={22} color="#64748B" />
              <Text style={styles.menuItemLabel}>Interview History</Text>
            </Pressable>

            <Pressable style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={() => handleMenuPress("saved-jobs")}>
              <Ionicons name="bookmark-outline" size={22} color="#64748B" />
              <Text style={styles.menuItemLabel}>Saved Jobs</Text>
            </Pressable>
          </BlurView>
        </View>

        <View style={styles.menuSection}>
          <BlurView intensity={40} tint="light" style={styles.menuCard}>
            <Pressable style={styles.menuItem} onPress={() => handleMenuPress("settings")}>
              <Ionicons name="settings-outline" size={22} color="#64748B" />
              <Text style={styles.menuItemLabel}>Settings</Text>
            </Pressable>

            <Pressable style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={() => handleMenuPress("logout")}>
              <Ionicons name="log-out-outline" size={22} color="#EF4444" />
              <Text style={[styles.menuItemLabel, { color: "#EF4444" }]}>Logout</Text>
            </Pressable>
          </BlurView>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ================= BOTTOM NAV ================= */}

      <BlurView intensity={70} tint="light" style={styles.bottomNavContainer}>
        <View style={styles.navRow}>
          <Pressable style={styles.navItem} onPress={() => router.push("/home")}>
            <Ionicons name="home-outline" size={22} color="#64748B" />
            <Text style={styles.navLabel}>Home</Text>
          </Pressable>

          <Pressable style={styles.navItem} onPress={() => router.push("/explore")}>
            <Ionicons name="search-outline" size={22} color="#64748B" />
            <Text style={styles.navLabel}>Explore</Text>
          </Pressable>

          <Pressable style={[styles.navItem, styles.navItemActive]}>
            <Ionicons name="person" size={22} color="#2563EB" />
            <Text style={[styles.navLabel, { color: "#2563EB" }]}>Profile</Text>
          </Pressable>
        </View>
      </BlurView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* ================= CONTAINER ================= */

  container: { flex: 1, backgroundColor: "#F5F7FB" },
  content: { padding: 20 },

  /* ================= PROFILE CARD ================= */

  glassCard: {
    backgroundColor: "rgba(255, 255, 255, 0.70)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.45)",
    padding: 24,
    marginBottom: 20,
  },

  profileHeaderRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  profileAvatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#2563EB", justifyContent: "center", alignItems: "center" },
  profileAvatarText: { color: "#FFF", fontSize: 28, fontWeight: "700" },
  profileInfo: { marginLeft: 16 },
  profileName: { fontSize: 20, fontWeight: "700", color: "#0F172A" },
  profileEmail: { color: "#64748B", fontSize: 15 },

  wizardButton: { flexDirection: "row", backgroundColor: "#2563EB", padding: 12, borderRadius: 16, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  wizardButtonText: { color: "#FFF", fontWeight: "700", marginLeft: 8 },

  progressContainer: { width: "100%" },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  progressLabel: { fontSize: 14, fontWeight: "600", color: "#475569" },
  progressValue: { color: "#2563EB", fontWeight: "700" },
  progressTrack: { height: 8, backgroundColor: "rgba(37,99,235,0.12)", borderRadius: 4 },
  progressFill: { height: "100%", backgroundColor: "#2563EB", borderRadius: 4 },

  /* ================= MENU ================= */

  menuSection: { marginBottom: 20 },
  menuCard: { backgroundColor: "rgba(255, 255, 255, 0.70)", borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.45)", borderRadius: 24, paddingHorizontal: 20 },
  menuItem: { flexDirection: "row", paddingVertical: 18, alignItems: "center", borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "rgba(15,23,42,0.1)" },
  menuItemLabel: { fontSize: 16, fontWeight: "500", marginLeft: 14, color: "#1F2937" },

  /* ================= PREMIUM GLASS BOTTOM NAV ================= */
 /* --- Premium Light Glass Nav --- */
  bottomNavContainer: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: "rgba(255, 255, 255, 0.70)", // Light base color
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.45)",
    borderRadius: 36,
    paddingTop: 4, 
    paddingBottom: 4,
    paddingHorizontal: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12, 
    shadowRadius: 20,
    elevation: 9,
  },

  /* Bottom Nav Tab Row */
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 30, // The pill shape for the highlight
  },
  navItemActive: {
    backgroundColor: "rgba(37, 99, 235, 0.12)", // Highlight pill background (blue tinted)
    borderWidth: 1,
    borderColor: "rgba(37, 99, 235, 0.05)", // Subtle inner ring
  },
  navLabel: {
    fontSize: 10, // Adjusted from 8 so it's readable
    color: "#64748B", // Dimmed inactive text
    marginTop: 4,
    fontWeight: "600",
  },
  navLabelActive: {
    color: "#2563EB", // Bright active text
    fontWeight: "600",
  },
});