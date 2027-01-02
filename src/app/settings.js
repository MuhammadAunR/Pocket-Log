import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useExpenses } from "../context/ExpenseProvider";

export default function Settings() {

    const { budget, setBudget } = useExpenses();
    const [budgetInput, setBudgetInput] = useState(0);

    const saveBudget = async () => {
        const trimmed = String(budgetInput ?? "").trim();
        const numericBudget = Number(trimmed);

        if (!trimmed) {
            Alert.alert("Error", "Input field required.");
            return;
        }

        if (isNaN(numericBudget) || numericBudget <= 0) {
            Alert.alert("Invalid budget", "Budget must be a positive number greater than zero.");
            return;
        }

        try {
            await AsyncStorage.setItem("budget", JSON.stringify(numericBudget));
            setBudget(numericBudget);
            setBudgetInput("");
            Alert.alert("Success", "Budget set successfully.");
        } catch (error) {
            console.log("Failed to set budget", error);
            Alert.alert("Error", "Try setting budget again.");
        }
    };

    useEffect(() => {
        const getBudgetFromStorage = async () => {
            try {
                const saved = await AsyncStorage.getItem("budget");
                if (saved !== null) {
                    setBudget(JSON.parse(saved));
                }
            } catch (error) {
                console.log("Failed to load budget", error);
            }
        };
        getBudgetFromStorage();
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: "honeydew" }}>
            <View style={styles.header}>
                <Text style={styles.headerText1}>Your monthly budget is:</Text>
                <Text style={styles.headerText2}>Rs. {budget || 0}</Text>
            </View>

            <View style={styles.textContainer}>
                <Text style={{ fontSize: 18, fontWeight: "500" }}>
                    Set your monthly budget (Rs.)
                </Text>
                <TextInput
                    style={styles.textInput}
                    value={budgetInput === 0 ? '' : String(budgetInput ?? "")}
                    onChangeText={(text) => setBudgetInput(text)}
                    placeholder="e.g. 5000"
                    keyboardType="numeric"
                />
            </View>

            <TouchableOpacity style={styles.btn} onPress={saveBudget}>
                <Text style={styles.btnText}>Save budget</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "darkseagreen",
        padding: 15,
        gap: 5,
        margin: 10,
        borderRadius: 10,
    },
    headerText1: {
        fontSize: 16,
    },
    headerText2: {
        fontSize: 28,
        fontWeight: "800",
    },
    textContainer: {
        margin: 10,
        flexDirection: "column",
        gap: 10,
    },
    textInput: {
        backgroundColor: "white",
        paddingVertical: 10,
        paddingHorizontal: 20,
        fontSize: 16,
        color: "#333",
        borderRadius: 10,
        borderColor: "gray",
        borderWidth: 2,
    },
    btn: {
        backgroundColor: "darkseagreen",
        paddingVertical: 12,
        paddingHorizontal: 20,
        margin: 10,
        borderRadius: 10,
    },
    btnText: {
        fontSize: 18,
        fontWeight: "500",
        textAlign: "center",
    },
});
