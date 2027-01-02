import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack
    screenOptions={{
      title: 'Pocket Log',
      headerStyle: { backgroundColor: "darkseagreen" },
      headerTitleStyle: { fontWeight: "600" },
    }}>
    <Stack.Screen
      name="add-expense"
      options={{
        headerShown: true,
        title: "Add Expense",
        headerStyle: { backgroundColor: "darkseagreen" },
        headerTitleStyle: { fontWeight: "600" },
      }}
    />
    <Stack.Screen
      name="settings"
      options={{
        headerShown: true,
        title: "Settings",
        headerStyle: { backgroundColor: "darkseagreen" },
        headerTitleStyle: { fontWeight: "600" },
      }}
    />
  </Stack>;
}