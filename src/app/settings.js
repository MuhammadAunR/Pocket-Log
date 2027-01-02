import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Settings() {

    const [budget, setBudget] = useState('')
    const [stored, setStored] = useState('')

    const saveBudget = async () => {
        if (!budget.trim()) {
            alert('Input field required.')
            return
        }
        if (Number(budget) < 0 || Number(budget) === 0) {
            alert('Invalid budget')
            return
        }
        try {
            await AsyncStorage.setItem('budget', JSON.stringify(budget))
            setStored(budget)
            alert('Budget set successfully')
            setBudget('')
        } catch (error) {
            console.log('Failed to set budget', error)
            alert('Try setting budget again.')
        }
    }

    useEffect(() => {
        const getBudgetFromStorage = async () => {
            const saved = await AsyncStorage.getItem('budget')
            if (saved) {
                setStored(JSON.parse(saved))
            }
        }
        getBudgetFromStorage()
    }, [])



    return (
        <View>

            <View style={styles.header}>
                <Text style={styles.headerText1}>Your monthly budget is:</Text>
                <Text style={styles.headerText2}>Rs. {stored || '0'}</Text>
            </View>

            <View style={styles.textContainer}>
                <Text style={{ fontSize: 18, fontWeight: '500' }}>Set your monthly budget. (Rs)</Text>
                <TextInput
                    style={styles.textInput}
                    value={budget}
                    onChangeText={(text) => setBudget(text)}
                    placeholder='e.g. 5000' />
            </View>

            <TouchableOpacity style={styles.btn} onPress={saveBudget}>
                <Text style={styles.btnText}>Save budget</Text>
            </TouchableOpacity>
        </View>
    )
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
    textContainer: {
        margin: 10,
        flexDirection: 'column',
        gap: 10,
    },
    textInput: {
        outlineStyle: 'none',
        backgroundColor: 'white',
        paddingVertical: 10,
        paddingHorizontal: 20,
        fontSize: 16,
        color: 'grey',
        borderRadius: 10,
        borderColor: 'gray',
        borderWidth: 2,
    },
    btn: {
        backgroundColor: 'darkseagreen',
        paddingVertical: 12,
        paddingHorizontal: 20,
        margin: 10,
        borderRadius: 10,
        borderWidth: 0,
        outlineStyle: 'none'
    },
    btnText: {
        fontSize: 18,
        fontWeight: "500",
        textAlign: 'center'
    },
});