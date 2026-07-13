import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function SettingsScreen() {
  const router = useRouter();

const SETTINGS_SECTIONS = [
  {
    title: "Account",
    items: [
      { label: "Edit Profile", icon: "person-outline", danger: false },
      { label: "Security & Privacy", icon: "shield-outline", danger: false },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "Notifications", icon: "notifications-outline", danger: false },
      { label: "Dark Mode", icon: "moon-outline", danger: false },
    ],
  },
  {
    title: "Account Actions",
    items: [
      {
        label: "Logout",
        icon: "log-out-outline",
        danger: true,
      },
    ],
  },
];

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await SecureStore.deleteItemAsync("access_token");

            router.replace("/login");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {SETTINGS_SECTIONS.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <BlurView intensity={40} tint="light" style={styles.card}>
              {section.items.map((item, i) => (
                <Pressable
                  key={i}
                  style={[
                  styles.item,
                  i !== section.items.length - 1 && styles.border,
                  ]}
                  onPress={() => {
                  if (item.label === "Logout") {
                  handleLogout();
                  }
                  }}>
                  <View style={styles.itemLeft}>
                    <Ionicons
                    name={item.icon as any}
                    size={20}
                    color={item.danger ? "#EF4444" : "#64748B"}/>
                    <Text
                  style={[
                  styles.itemLabel,
                  item.danger && { color: "#EF4444" },
                  ]}
                  >
                    {item.label}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                </Pressable>
              ))}
            </BlurView>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,

    backgroundColor: "#F5F7FB",
  },

  header: {
    flexDirection: "row",

    alignItems: "center",

    padding: 20,
  },

  headerTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: "#0F172A",

    marginLeft: 16,
  },

  content: {
    padding: 20,
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 14,

    fontWeight: "700",

    color: "#64748B",

    textTransform: "uppercase",

    marginBottom: 10,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.70)",

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.45)",

    borderRadius: 20,

    paddingHorizontal: 16,
  },

  item: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    paddingVertical: 16,
  },

  border: {
    borderBottomWidth: StyleSheet.hairlineWidth,

    borderBottomColor: "#E2E8F0",
  },

  itemLeft: {
    flexDirection: "row",

    alignItems: "center",
  },

  itemLabel: {
    fontSize: 16,

    color: "#1F2937",

    marginLeft: 12,
  },

});