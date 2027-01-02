import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ExpenseCard from '../../components/ExpenseCard';
import { useExpenses } from "../context/ExpenseProvider";

export default function Index() {

  const { expenses, setExpenses, budget } = useExpenses()

  const handleDeleteExpense = (id) => {
    Alert.alert("Delete Expense", "Are you sure you want to delete?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const remainingExpenses = expenses.filter((item) => item.id !== id);
          await AsyncStorage.setItem("expenses", JSON.stringify(remainingExpenses));
          setExpenses(remainingExpenses);
        },
      },
    ]);
  };

  const now = new Date()

  const totalExpenses = expenses.reduce((acc, curr) => {
    const d = new Date(curr.date)
    const isThisMonth = d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    return isThisMonth ? acc + (Number(curr.price) || 0) : acc
  }, 0)

  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  const daysLeft = daysInMonth - now.getDate() + 1
  const remaining = Number(budget) - totalExpenses
  const safeSpendPerDay = Math.max(0, Math.floor(remaining / daysLeft))

  return (
    <View style={{ flex: 1, backgroundColor: 'honeydew' }}>

      <View style={styles.mainBody}>

        <View style={styles.header}>
          <Text style={styles.headerText1}>Spent in month of {new Date().toLocaleString('default', { month: 'long' })}</Text>
          <Text style={styles.headerText2}>Rs. {totalExpenses}</Text>
          <Text
            style={styles.headerText3}>
            Your monthly budget is : Rs. {budget}
          </Text>
          <Text style={styles.headerText3}>
            Remaining budget for this month is : Rs. {remaining}
          </Text>
          {Number(budget) > 0 && (
            <Text style={styles.headerText3}>
              {remaining < 0
                ? `Over budget by Rs. ${-remaining}`
                : `Safe to spend: Rs. ${safeSpendPerDay} per day`}
            </Text>
          )}
          {budget === 0 && <Text
            style={styles.headerText3}>
            Set a monthly budget in Settings to see your daily limit
          </Text>
          }
        </View>

        {expenses.length === 0 && <View style={{ padding: 15 }}>
          <Text style={{ color: 'grey', textAlign: 'center', fontSize: 18 }}>No expenses yet. Tap "Add expenses" to log your first one</Text>
        </View>
        }

        <View style={{ flex: 1 }}>
          <FlatList
            data={expenses}
            renderItem={({ item }) =>
              <ExpenseCard item={item} handleDeleteExpense={handleDeleteExpense} />
            }
            keyExtractor={item => item.id}
          />
        </View>

        <View>
          <TouchableOpacity style={styles.Btn1} onPress={() => router.push('/add-expense')}>
            <Text style={styles.BtnText}>Add expenses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.Btn2} onPress={() => router.push('/settings')}>
            <Text style={styles.BtnText}>Settings</Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'darkseagreen',
    padding: 15,
    gap: 5,
    margin: 10,
    borderRadius: 10
  },
  headerText1: {
    fontSize: 16
  },
  headerText2: {
    fontSize: 28,
    fontWeight: '800',
  },
  headerText3: {
    fontSize: 16
  },
  mainBody: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: "space-between",
  },
  Btn1: {
    backgroundColor: 'darkseagreen',
    fontSize: 28,
    fontWeight: "600",
    paddingVertical: 12,
    paddingHorizontal: 20,
    margin: 10,
    borderRadius: 10,
    outlineWidth: 0,
  },
  BtnText: {
    fontSize: 18,
    fontWeight: "500",
    textAlign: 'center'
  },
  Btn2: {
    fontSize: 28,
    fontWeight: "600",
    paddingVertical: 12,
    paddingHorizontal: 20,
    margin: 10,
    borderColor: 'grey',
    borderWidth: 3,
    borderRadius: 10,
    outlineWidth: 0,
  },
});
