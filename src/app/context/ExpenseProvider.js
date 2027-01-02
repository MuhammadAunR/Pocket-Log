import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext();
export const useExpenses = () => useContext(ExpenseContext)

export function ExpenseProvider({ children }) {

    const [expenses, setExpenses] = useState([])
    const [budget, setBudget] = useState(0)

    useEffect(() => {
        const loadData = async () => {
            const savedExpenses = await AsyncStorage.getItem("expenses");
            const savedBudget = await AsyncStorage.getItem("budget");
            if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
            if (savedBudget) setBudget(Number(savedBudget));
        };
        loadData();
    }, []);

    return (
        <ExpenseContext.Provider value={{ expenses, setExpenses, budget, setBudget }}>
            {children}
        </ExpenseContext.Provider>
    );
}