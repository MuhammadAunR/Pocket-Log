import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from "react-native";

export default function ExpenseCard({ item, handleDeleteExpense }) {
    return (
        <View style={styles.container}>
            <View style={{ gap: 5 }}>
                <Text style={{ fontSize: 18, fontWeight: "500" }}>{item.expense}</Text>
                <View style={{ flexDirection: 'row', gap: 5 }}>
                    <Text style={{ fontSize: 16 }}>{item.category} -</Text>
                    <Text style={{ fontSize: 16 }}>{item.date}</Text>
                </View>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 5 }}>
                <Text style={{ fontSize: 18, fontWeight: "500" }}>Rs. {item.price}</Text>
                <MaterialIcons name="delete" size={20} color="red" onPress={() => handleDeleteExpense(item.id)} />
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