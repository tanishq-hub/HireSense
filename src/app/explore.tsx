import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  const router = useRouter();
  
  // Set default tab to "explore" for this screen
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "profile">("explore");

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= MAIN CONTENT (CENTERED) ================= */}
      <View style={styles.content}>
        <BlurView intensity={40} tint="light" style={styles.glassCard}>
          
          {/* Icon Wrap */}
          <View style={styles.iconWrap}>
            <Ionicons name="rocket-outline" size={48} color="#2563EB" />
          </View>

          {/* Text Content */}
          <Text style={styles.title}>Job Board Coming Soon!</Text>
          <Text style={styles.subtitle}>
            We are working hard behind the scenes to bring you the best job opportunities. Soon, you'll be able to search, filter, and apply directly from here.
          </Text>

          {/* Action Button (Placeholder) */}
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              pressed && styles.pressedScale
            ]}
          >
            <Ionicons name="notifications-outline" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.buttonText}>Notify Me</Text>
          </Pressable>

        </BlurView>
      </View>

      {/* ================= PREMIUM GLASS BOTTOM NAV ================= */}
      <BlurView intensity={70} tint="light" style={styles.bottomNavContainer}>
        {/* Main Navigation Tabs */}
        <View style={styles.navRow}>
          <NavItem
            label="Home"
            icon="home-outline"
            activeIcon="home"
            isActive={activeTab === "home"}
            onPress={() => {
              setActiveTab("home");
              router.push("/home"); // Goes to your home.tsx
            }}
          />
          <NavItem
            label="Explore"
            icon="search-outline"
            activeIcon="search"
            isActive={activeTab === "explore"}
            onPress={() => {
              setActiveTab("explore");
              // Already here, no push needed
            }}
          />
          <NavItem
            label="Profile"
            icon="person-outline"
            activeIcon="person"
            isActive={activeTab === "profile"}
            onPress={() => {
              setActiveTab("profile");
              router.push("/profile");
            }}
          />
        </View>
      </BlurView>
    </SafeAreaView>
  );
}

/* ============================================================
   NAV ITEM SUBCOMPONENT
   ============================================================ */
function NavItem({
  label,
  icon,
  activeIcon,
  isActive,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
  isActive: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.navItem,
        isActive && styles.navItemActive,
        pressed && styles.pressedScale,
      ]}
    >
      <Ionicons
        name={isActive ? activeIcon : icon}
        size={22}
        color={isActive ? "#2563EB" : "#64748B"}
      />
      <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
        {label}
      </Text>
    </Pressable>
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
  content: { 
    flex: 1, 
    justifyContent: "center", 
    paddingHorizontal: 20,
    // Push the content up slightly so it doesn't collide with the bottom nav visually
    paddingBottom: 80, 
  },
  pressedScale: {
    transform: [{ scale: 0.97 }],
  },

  /* --- Glass Card Empty State --- */
  glassCard: {
    backgroundColor: "rgba(255, 255, 255, 0.70)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.45)",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(37,99,235,0.10)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: { 
    fontSize: 22, 
    fontWeight: "700", 
    color: "#0F172A", 
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: { 
    fontSize: 15, 
    color: "#64748B", 
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
  },
  
  /* --- Primary Button --- */
  button: {
    flexDirection: "row",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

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