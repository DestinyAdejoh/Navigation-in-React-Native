import { Stack } from "expo-router";
import { Button, Alert } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#f4511e",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Overview",
        }}
      />

      <Stack.Screen
        name="profile"
        options={({ route }) => ({
          title: route.params?.username
            ? `${String(route.params.username)}'s Profile`
            : "Profile",
        })}
      />

      <Stack.Screen
        name="settings"
        initialParams={{
          notifications: "true",
          darkMode: "false",
          language: "English",
        }}
        options={{
          title: "Settings",
          headerRight: () => (
            <Button
              onPress={() => Alert.alert("Info", "Settings details")}
              title="Info"
              color="#000"
            />
          ),
        }}
      />
    </Stack>
  );
}
