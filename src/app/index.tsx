import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ExpenseCard from '../../components/ExpenseCard';

export default function Index() {

  const [expenses, setExpenses] = useState<any[]>([])

  useFocusEffect(
    useCallback(() => {
      const loadExpenses = async () => {
        try {
          const savedData = await AsyncStorage.getItem("expenses");
          if (savedData) {
            setExpenses(JSON.parse(savedData));
          }
        } catch (error) {
          console.log("Error loading data:", error);
        }
      };

      loadExpenses();
    }, [])
  );

  const handleDeleteExpense = async (id: string) => {
    const confirmation = window.confirm('Are you sure to delete?')
    if (!confirmation) return
    const remainingExpenses = expenses.filter(item => item.id !== id)
    await AsyncStorage.setItem('expenses', JSON.stringify(remainingExpenses))
    alert('Deleted')
    setExpenses(remainingExpenses)
  }

  const totalExpenses = expenses.reduce(
    (acc, curr) => acc + (Number(curr.price) || 0),
    0
  );


  return (
    <View style={{ flex: 1, backgroundColor: 'honeydew' }}>

      <View style={styles.mainBody}>

        <View style={styles.header}>
          <Text style={styles.headerText1}>Spent this month</Text>
          <Text style={styles.headerText2}>Rs. {totalExpenses}</Text>
          <Text style={styles.headerText3}>Set a monthly budget in Settings to see your daily limit</Text>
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
