import React, { useState } from 'react';
import { View, Text, TextInput, Button, Pressable, StyleSheet } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [op, setOp] = useState('');
  const [result, setResult] = useState(null);

  const calculer = () => {
    const a = parseFloat(val1);
    const b = parseFloat(val2);

    if (isNaN(a) || isNaN(b)) {
      setResult('Veuillez entrer des nombres valides.');
      return;
    }

    let res = 0;

    switch (op) {
      case '+':
        res = a + b;
        break;
      case '-':
        res = a - b;
        break;
      case '*':
        res = a * b;
        break;
      default:
        setResult('Veuillez choisir une opération.');
        return;
    }

    setResult(`Résultat : ${res}`);
  };

  const clear = () => {
    setVal1('');
    setVal2('');
    setOp('');
    setResult(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP Calculatrice</Text>

      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        placeholderTextColor="#94A3B8"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        placeholderTextColor="#94A3B8"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      <View style={styles.row}>
        <Pressable style={styles.opButton} onPress={() => setOp('+')}>
          <Text style={styles.opText}>+</Text>
        </Pressable>

        <Pressable style={styles.opButton} onPress={() => setOp('-')}>
          <Text style={styles.opText}>-</Text>
        </Pressable>

        <Pressable style={styles.opButton} onPress={() => setOp('*')}>
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      <Text style={styles.selected}>
        Opération sélectionnée : {op || 'Aucune'}
      </Text>

      <Button title="Calculer" onPress={calculer} />

      {result && <Text style={styles.result}>{result}</Text>}

      <View style={{ marginTop: 20 }}>
        <Button title="Clear" color="red" onPress={clear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#E2E8F0',
    marginBottom: 30,
  },

  input: {
    width: '90%',
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    marginVertical: 10,
    borderRadius: 14,
    fontSize: 17,
    color: '#F1F5F9',

    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginVertical: 20,
  },

  opButton: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 14,
    width: 70,
    alignItems: 'center',
    borderRadius: 14,

    elevation: 6,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },

  opText: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: '700',
  },

  selected: {
    textAlign: 'center',
    marginBottom: 15,
    color: '#CBD5E1',
    fontSize: 18,
  },

  result: {
    marginTop: 30,
    fontSize: 26,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#38BDF8',
  },
});