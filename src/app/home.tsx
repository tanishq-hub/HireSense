import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React,{ useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getProfile } from "@/services/user";

/* ============================================================
   TYPES
   ============================================================ */

type PrepStatus = "done" | "pending" | "not_started";

interface PrepItem {
  key: string;
  label: string;
  status: PrepStatus;
  icon: keyof typeof Ionicons.glyphMap;
}

interface QuickAction {
  key: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  route: any; // Kept as any for your existing routing logic
}

/* ============================================================
   STATIC CONFIG
   ============================================================ */

const QUICK_ACTIONS: QuickAction[] = [
  {
    key: "upload-resume",
    icon: "cloud-upload-outline",
    title: "Upload Resume",
    subtitle: "Start Here",
    route: "/resume", // Connected to your resume.tsx page
  },
  {
    key: "ats-score",
    icon: "checkmark-done-outline",
    title: "ATS Analysis",
    subtitle: "Analyze Resume",
    route: "/ats-report",
  },
  {
    key: "resume-vs-jd",
    icon: "briefcase-outline",
    title: "Resume vs JD",
    subtitle: "Compare Skills",
    route: "/resumevsjd",
  },
  {
    key: "mock-interview",
    icon: "mic-outline",
    title: "Mock Interview",
    subtitle: "Practice AI",
    route: "/mock_interview",
  },
];

const PREP_ITEMS: PrepItem[] = [
  { key: "resume", label: "Resume", status: "done", icon: "document-text-outline" },
  { key: "ats", label: "ATS", status: "pending", icon: "speedometer-outline" },
  { key: "interview", label: "Interview", status: "not_started", icon: "mic-outline" },
];

/* ============================================================
   HELPERS
   ============================================================ */

function getGreeting(date: Date = new Date()) {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return "Good Morning ";
  if (hour >= 12 && hour < 17) return "Good Afternoon ";
  if (hour >= 17 && hour < 21) return "Good Evening ";
  return "Good Night ";
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).map((part) => part[0]?.toUpperCase() ?? "").slice(0, 2).join("");
}

function statusMeta(status: PrepStatus) {
  switch (status) {
    case "done": return { label: "Uploaded", color: "#16A34A", bg: "rgba(22,163,74,0.10)" };
    case "pending": return { label: "Pending", color: "#D97706", bg: "rgba(217,119,6,0.10)" };
    case "not_started":
    default: return { label: "Not Started", color: "#64748B", bg: "rgba(100,116,139,0.10)" };
  }
}

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Dashboard() {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const router = useRouter();
useEffect(() => {
  const fetchUserData = async () => {
    try {
      const response = await getProfile();

      setUser({
        name: response.data.name,
      });

    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  fetchUserData();
}, []);
  const initials = useMemo(() => getInitials(user?.name || ""), [user?.name]);
  const greeting = useMemo(() => getGreeting(), []);
  const readinessScore = 82;
  const [searchValue, setSearchValue] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "profile">("home");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{greeting} 👋</Text>
            <Text style={styles.userName}>{user?.name || "User"}</Text>
            <Text style={styles.subtitle}>Ready to crack your next interview?</Text>
          </View>
          <Pressable onPress={() => router.push("/profile")} style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        </View>

        {/* GLASS SEARCH BAR */}
        <BlurView intensity={40} tint="light" style={[styles.searchContainer, searchFocused && styles.searchContainerFocused]}>
          <Ionicons name="search" size={20} color="#64748B" />
          <TextInput
            placeholder="Search Job Role..."
            placeholderTextColor="#94A3B8"
            value={searchValue}
            onChangeText={setSearchValue}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={styles.searchInput}
          />
          <Pressable style={({ pressed }) => [styles.filterButton, pressed && styles.pressedScale]}>
            <Ionicons name="options-outline" size={18} color="#2563EB" />
          </Pressable>
        </BlurView>

        {/* CAREER READINESS SCORE */}
        <BlurView intensity={35} tint="light" style={styles.readinessCard}>
          <View style={styles.readinessHeaderRow}>
            <Text style={styles.readinessTitle}>Career Readiness</Text>
            <Ionicons name="trending-up-outline" size={20} color="#2563EB" />
          </View>
          <Text style={styles.readinessScore}>{readinessScore}%</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(Math.max(readinessScore, 0), 100)}%` }]} />
          </View>
          <Text style={styles.readinessHint}>Complete your profile and upload your resume to begin.</Text>
        </BlurView>

        {/* QUICK ACTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>

        <View style={styles.grid}>
          {QUICK_ACTIONS.map((action) => (
            <Pressable
              key={action.key}
              onPress={() => router.push(action.route)}
              style={({ pressed }) => [styles.card, pressed && styles.pressedScale]}
            >
              <BlurView intensity={30} tint="light" style={styles.cardBlur}>
                <View style={styles.cardIconWrap}>
                  <Ionicons name={action.icon} size={24} color="#2563EB" />
                </View>
                <Text style={styles.cardTitle}>{action.title}</Text>
                <Text style={styles.cardSubtitle}>{action.subtitle}</Text>
              </BlurView>
            </Pressable>
          ))}
        </View>

        {/* CONTINUE PREPARING */}
        <Text style={styles.sectionTitle}>Continue Preparing</Text>
        <View style={styles.prepList}>
          {PREP_ITEMS.map((item) => {
            const meta = statusMeta(item.status);
            return (
              <View key={item.key} style={styles.prepRow}>
                <View style={styles.prepLeft}>
                  <View style={styles.prepIconWrap}>
                    <Ionicons name={item.icon} size={18} color="#2563EB" />
                  </View>
                  <Text style={styles.prepLabel}>{item.label}</Text>
                </View>
                <View style={[styles.prepBadge, { backgroundColor: meta.bg }]}>
                  <Text style={[styles.prepBadgeText, { color: meta.color }]}>{meta.label}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* RECENT ACTIVITY */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activity}>
          <Ionicons name="time-outline" size={22} color="#94A3B8" />
          <Text style={styles.activityText}>No recent activity yet.</Text>
          <Text style={styles.activitySubtext}>Upload your resume to begin.</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* PREMIUM GLASS BOTTOM NAV */}
      <BlurView intensity={70} tint="light" style={styles.bottomNavContainer}>
        <View style={styles.navRow}>
          <NavItem label="Home" icon="home-outline" activeIcon="home" isActive={activeTab === "home"} onPress={() => setActiveTab("home")} />
          <NavItem label="Explore" icon="search-outline" activeIcon="search" isActive={activeTab === "explore"} onPress={() => { setActiveTab("explore"); router.push("/explore"); }} />
          <NavItem label="Profile" icon="person-outline" activeIcon="person" isActive={activeTab === "profile"} onPress={() => { setActiveTab("profile"); router.push("/profile"); }} />
        </View>
      </BlurView>
    </SafeAreaView>
  );
}

function NavItem({ label, icon, activeIcon, isActive, onPress }: any) {
  return (
    <Pressable onPress={onPress} style={[styles.navItem, isActive && styles.navItemActive]}>
      <Ionicons name={isActive ? activeIcon : icon} size={22} color={isActive ? "#2563EB" : "#64748B"} />
      <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}

/* ============================================================
   STYLES (Left intact as per your original request)
   ============================================================ */

const COLORS = { 
  primary: "#2563EB", 
  background: "#F5F7FB", 
  card: "rgba(255,255,255,0.70)", 
  border: "rgba(255,255,255,0.45)", 
  heading: "#0F172A", 
  subtitle: "#64748B" 
};

const styles = StyleSheet.create({

  /* ==========================================================
     CONTAINER
  ========================================================== */

  container: {
    flex: 1,

    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },

  pressedScale: {
    transform: [
      {
        scale: 0.97,
      },
    ],
  },

  /* ==========================================================
     HEADER
  ========================================================== */

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-start",

    marginBottom: 24,
  },

  headerLeft: {
    flex: 1,

    paddingRight: 12,
  },

  greeting: {
    fontSize: 16,

    color: COLORS.subtitle,
  },

  userName: {
    fontSize: 28,

    fontWeight: "700",

    color: COLORS.heading,

    marginTop: 4,
  },

  subtitle: {
    fontSize: 15,

    color: COLORS.subtitle,

    marginTop: 6,
  },

  avatar: {
    width: 52,
    height: 52,

    borderRadius: 26,

    backgroundColor: COLORS.primary,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.15,

    shadowRadius: 8,

    elevation: 5,
  },

  avatarText: {
    color: "#FFFFFF",

    fontSize: 17,

    fontWeight: "700",
  },

  /* ==========================================================
     SEARCH BAR
  ========================================================== */

  searchContainer: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 22,

    paddingHorizontal: 16,

    paddingVertical: 6,

    marginBottom: 18,

    overflow: "hidden",
  },

  searchContainerFocused: {
    borderColor: COLORS.primary,

    borderWidth: 1.5,
  },

  searchInput: {
    flex: 1,

    fontSize: 15,

    marginLeft: 10,

    paddingVertical: 8,

    color: COLORS.heading,
  },

  filterButton: {
    width: 36,
    height: 36,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 18,

    backgroundColor: "rgba(37,99,235,0.10)",
  },

  /* ==========================================================
     READINESS CARD
  ========================================================== */

  readinessCard: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 24,

    padding: 20,

    marginBottom: 28,
  },

  readinessHeaderRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  readinessTitle: {
    fontSize: 16,

    fontWeight: "600",

    color: COLORS.heading,
  },

  readinessScore: {
    fontSize: 36,

    fontWeight: "800",

    color: COLORS.primary,

    marginTop: 8,
  },

  progressTrack: {
    height: 8,

    borderRadius: 4,

    backgroundColor: "rgba(37,99,235,0.12)",

    marginTop: 12,
  },

  progressFill: {
    height: "100%",

    backgroundColor: COLORS.primary,

    borderRadius: 4,
  },

  readinessHint: {
    fontSize: 13,

    color: COLORS.subtitle,

    marginTop: 12,
  },

  /* ==========================================================
     SECTION
  ========================================================== */

  sectionHeader: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: COLORS.heading,

    marginBottom: 16,
  },

  viewAll: {
    color: COLORS.primary,

    fontWeight: "600",

    fontSize: 14,
  },

  /* ==========================================================
     QUICK ACTIONS
  ========================================================== */

  grid: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    marginBottom: 28,
  },

  card: {
    width: "48%",

    borderRadius: 24,

    marginBottom: 16,
  },

  cardBlur: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 24,

    padding: 18,
  },

  cardIconWrap: {
    width: 44,
    height: 44,

    borderRadius: 14,

    backgroundColor: "rgba(37,99,235,0.10)",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 15,

    fontWeight: "700",

    color: COLORS.heading,
  },

  cardSubtitle: {
    fontSize: 12,

    color: COLORS.subtitle,

    marginTop: 3,
  },

  /* ==========================================================
     CONTINUE PREPARING
  ========================================================== */

  prepList: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 24,

    paddingVertical: 6,

    paddingHorizontal: 16,

    marginBottom: 28,
  },

  prepRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    paddingVertical: 12,

    borderBottomWidth: StyleSheet.hairlineWidth,

    borderBottomColor: "rgba(15,23,42,0.06)",
  },

  prepLeft: {
    flexDirection: "row",

    alignItems: "center",
  },

  prepIconWrap: {
    width: 34,
    height: 34,

    borderRadius: 12,

    backgroundColor: "rgba(37,99,235,0.10)",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 12,
  },

  prepLabel: {
    fontSize: 15,

    fontWeight: "600",

    color: COLORS.heading,
  },

  prepBadge: {
    paddingHorizontal: 10,

    paddingVertical: 5,

    borderRadius: 12,
  },

  prepBadgeText: {
    fontSize: 12,

    fontWeight: "700",
  },

  /* ==========================================================
     RECENT ACTIVITY
  ========================================================== */

  activity: {
    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    borderRadius: 24,

    paddingVertical: 28,

    alignItems: "center",
  },

  activityText: {
    color: COLORS.heading,

    fontSize: 15,

    fontWeight: "600",

    marginTop: 10,
  },

  activitySubtext: {
    color: COLORS.subtitle,

    fontSize: 13,

    marginTop: 4,
  },

  /* ==========================================================
     BOTTOM NAVIGATION
  ========================================================== */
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