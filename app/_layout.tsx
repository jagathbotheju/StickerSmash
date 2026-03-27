import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerTitle: "Pokedex" }} />
      <Stack.Screen
        name="details"
        options={{
          headerTitle: "Pokemon Details",
          presentation: "formSheet",
          sheetAllowedDetents: [0.5, 0.75, 1],
          sheetGrabberVisible: true,
          sheetElevation: 4,
          headerShown: true,
        }}
      />
    </Stack>
  );
}
