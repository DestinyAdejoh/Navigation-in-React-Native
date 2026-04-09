import { useLocalSearchParams } from "expo-router";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function SettingsScreen() {
  const { notifications, darkMode, language } = useLocalSearchParams<{
    notifications?: string;
    darkMode?: string;
    language?: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings Screen</Text>

      <View style={styles.card}>
        <Text style={styles.item}>Notifications: {notifications ?? "N/A"}</Text>
        <Text style={styles.item}>Dark Mode: {darkMode ?? "N/A"}</Text>
        <Text style={styles.item}>Language: {language ?? "N/A"}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#f4f4f4",
    borderRadius: 10,
    padding: 18,
  },
  item: {
    fontSize: 16,
    marginBottom: 8,
    color: "#333",
  },
});
