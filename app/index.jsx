import { Link } from 'expo-router';
import { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Home  = ()=> {
  const [number, setNumber] = useState(0);

  const handleNumberChange = (text) => {
    const numericValue = parseInt(text);
    setNumber(numericValue);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter a Number:</Text>
      <TextInput
        style={styles.input}
        onChangeText={handleNumberChange}
        value={number}
        keyboardType="numeric" 
        placeholder="e.g., 12345"
      />
      <Text style={styles.displayValue}>Incremented Number: {number}</Text>
      <TouchableOpacity style={styles.button} onPress={() => setNumber((number) => number + 1)}>
        <Text style={styles.buttonText}>Increase</Text>
      </TouchableOpacity>
      <Link href={'/settings'} ><Text style={styles.navigate}> Home </Text></Link>
    </View>
  );
}

export default Home;  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    width: '80%',
    backgroundColor: '#fff',
    fontSize: 16,
  },
  displayValue: {
    marginTop: 20,
    fontSize: 16,
    color: '#555',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  navigate:{
    marginTop: 20,
    fontSize: 16,
    color: 'blue',
    textDecorationLine: 'underline',
  }
});