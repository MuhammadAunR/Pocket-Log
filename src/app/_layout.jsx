import { Stack } from "expo-router";
import { ExpenseProvider } from '../context/ExpenseProvider';

export default function RootLayout() {
  return (
    <ExpenseProvider>
      <Stack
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
      </Stack>
    </ExpenseProvider>
  )
}