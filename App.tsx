import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {

  const[age, setAge] = useState<string>("")

  const ageAsNumber = age  !== '' && !isNaN(Number(age)) ? Number(age) : 0
  const lower: Number = ageAsNumber ? ((220 - ageAsNumber) * 0.65) : 0
  const upper: Number = ageAsNumber ? ((220 - ageAsNumber) * 0.85) : 0


  return (
    <View style={styles.container}>
      <Text style={styles.heading}> Heart Rate Limits Calulator</Text>
      <Text> Enter your age:</Text>

      <TextInput style={styles.input}
        placeholder="age"
        keyboardType="number-pad"
        onChangeText={setAge}
      />
      <Text>Lower Limit: {lower.toFixed(2)} bpm</Text>
      <Text>Upper Limit: {upper.toFixed(2)} bpm</Text>

      <StatusBar style="auto" />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ec7a7a',
    paddingTop: 100,
    paddingLeft: 20,

  },

  heading: {
    fontSize:28,
    fontWeight: 'bold',
    marginBottom: 20, 
  },

  input: {
    fontSize: 20,
    borderColor:'#e8c8c8',
    borderWidth: 1,
    width: 50,
    borderRadius: 4,

  }



});
