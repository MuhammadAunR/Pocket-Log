import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: 'honeydew' }}>

      <View style={styles.nameContainer}>
        <Text style={styles.appName}>Pocket Log</Text>
      </View>

      <View style={styles.mainBody}>

        <View style={styles.header}>
          <Text style={styles.headerText1}>Spent this month</Text>
          <Text style={styles.headerText2}>Rs. 0</Text>
          <Text style={styles.headerText3}>Set a monthly budget in Summary to see your daily limit</Text>
        </View>

        <View style={{ padding: 15 }}>
          <Text style={{ color: 'grey', textAlign: 'center', fontSize: 18 }}>No expenses yet. Tap "Add expenses" to log your first one</Text>
        </View>

        <View>
          <TouchableOpacity style={styles.Btn1}>
            <Text style={styles.BtnText}>Add expenses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.Btn2}>
            <Text style={styles.BtnText}>Summery and budget</Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  appName: {
    fontSize: 22,
    fontWeight: '600',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  nameContainer: {
    backgroundColor: 'darkseagreen'
  },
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
