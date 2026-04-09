import { router } from "expo-router";
import React from "react";
import { Pressable, SafeAreaView, StyleSheet, Text } from "react-native";

export default function HomeScreen() {
  const handleViewProfile = () => {
    router.push({
      pathname: "/profile",
      params: {
        username: "JohnDoe",
        email: "john@example.com",
        age: "25",
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.subtitle}>Welcome to the User Profile App</Text>

      <Pressable style={styles.button} onPress={handleViewProfile}>
        <Text style={styles.buttonText}>View Profile</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f4f4",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#f4511e",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});