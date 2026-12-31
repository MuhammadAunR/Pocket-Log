import { StyleSheet, Text, View } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';

export default function ExpenseCard() {
    return (
        <View style={styles.container}>
            <View style={{ gap: 5 }}>
                <Text style={{ fontSize: 18, fontWeight: "500" }}>Expense name</Text>
                <Text style={{ fontSize: 16 }}>Category</Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 5 }}>
                <Text style={{ fontSize: 18, fontWeight: "500" }}>Price</Text>
                <MaterialIcons name="delete" size={20} color="red" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        paddingVertical: 14,
        paddingHorizontal: 20,
        margin: 10,
        borderColor: 'gray',
        borderWidth: 2,
        borderRadius: 10,
    }
})