import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AddExpenseScreen() {

  const [inputValidation, setInputValidation] = useState('')
  const [categoryValidation, setcategoryValidation] = useState(false)
  const [formData, setFormData] = useState({
    expense: '',
    price: '',
    category: ''
  })

  const handleFormCategory = (cat) => {
    setFormData({ ...formData, category: cat })
  }

  const handleSaveExpense = async () => {
    if (!formData.expense.trim()) {
      setInputValidation('expense')
      return
    }
    if (!formData.price.trim()) {
      setInputValidation('price')
      return
    }
    if (!formData.category.trim()) {
      setcategoryValidation(true)
      return
    }
    try {

      // Creat new expense with id and date
      const newExpense = {
        id: Date.now().toString(),
        expense: formData.expense,
        price: formData.price,
        category: formData.category,
        date: new Date().toLocaleDateString()
      }

      // Get existing expenses from phone storage and parse it
      const existingData = await AsyncStorage.getItem("expenses")
      const expensesList = existingData ? JSON.parse(existingData) : []

      // Add newly created expense at top of the exisiting list of expenses
      const updatedList = [newExpense, ...expensesList]
      await AsyncStorage.setItem('expenses', JSON.stringify(updatedList))
      alert('Saved')
      router.push('/')

    } catch (error) {
      console.log('Error saving expense', error)
      alert('Try again')
    } finally {
      setFormData({
        expense: '',
        price: '',
        category: ''
      })
    }
  }

  useEffect(() => {
    if (formData.expense.trim() || formData.price.trim() || formData.category.trim()) {
      setInputValidation('')
      setcategoryValidation(false)
    }
  }, [formData])


  const categories = ['Food', 'Transport', 'Study', 'Mobile', 'Fun', 'Other']

  return (
    <View style={{ backgroundColor: 'honeydew', flex: 1 }}>

      <View style={styles.textContainer}>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>What did you spend on?</Text>
        <TextInput
          style={styles.textInput}
          value={formData.expense || ''}
          onChangeText={(text) => setFormData({ ...formData, expense: text })}
          placeholder='e.g. Canteen lunch' />
        {inputValidation.trim() === 'expense' && <Text style={styles.errorText}>Input required</Text>}
      </View>

      <View style={styles.textContainer}>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>Amount (Rs)</Text>
        <TextInput
          style={styles.textInput}
          value={formData.price || ''}
          onChangeText={(text) => setFormData({ ...formData, price: text })}
          placeholder='e.g. 250'
          keyboardType='numeric' />
        {inputValidation.trim() === 'price' && <Text style={styles.errorText}>Input required</Text>}
      </View>

      <View style={styles.textContainer}>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>Cateogry</Text>
        <View style={styles.categoryTextContainer}>
          {categories.map(cat => {
            return (
              <Text
                key={cat}
                style={[styles.categoryText, formData.category.trim() === cat && styles.activeCategory]}
                onPress={() => handleFormCategory(cat)}>
                {cat}
              </Text>
            )
          })}
        </View>
        {categoryValidation && <Text style={styles.errorText}>Category required</Text>}
      </View>

      <TouchableOpacity style={styles.Btn} onPress={handleSaveExpense}>
        <Text style={styles.BtnText}>Save expenses</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  categoryText: {
    fontSize: 16,
    fontWeight: '500',
    borderRadius: 50,
    borderColor: 'gray',
    borderWidth: 2,
    paddingVertical: 5,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    alignSelf: "flex-start",
  },
  categoryTextContainer: {
    flexDirection: 'row',
    gap: 7,
    flexWrap: 'wrap'
  },
  activeCategory: {
    backgroundColor: 'darkseagreen',
    borderColor: 'darkseagreen'
  },
  Btn: {
    backgroundColor: 'darkseagreen',
    paddingVertical: 12,
    paddingHorizontal: 20,
    margin: 10,
    borderRadius: 10,
    borderWidth: 0,
    outlineStyle: 'none'
  },
  BtnText: {
    fontSize: 18,
    fontWeight: "500",
    textAlign: 'center'
  },
  errorText: {
    fontSize: 14,
    fontWeight: "500",
    color: 'red',
    paddingHorizontal: 10,
  }
});