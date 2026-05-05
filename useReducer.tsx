import React, { useReducer } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

const reducer = (state: { count: number }, action: { type: string }) => {
  switch (action.type) {
    case 'somar':
      return {
        count: state.count + 1
      }
    case 'subtrair':
      if (state.count > 0) {
        return {
          count: state.count - 1
        }
      }
    case 'zerar':
      return {
        count: 0
      }
    default:
      return state
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })


  return (
    <View style={styles.container}>
      <TextInput style={styles.big}>{state.count}</TextInput>

      <View style={styles.inline}>
        <Button title="Zerar" onPress={() => {dispatch({type:'zerar'})}}></Button>
        <Button title="Reduzir" onPress={() => {dispatch({type:'subtrair'})}}></Button>
        <Button title="Adicionar" onPress={() => {dispatch({type:'somar'})}}></Button>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  big: {
    fontSize: 40,
    fontWeight: 700
  },
  inline: {
    flexDirection: 'row'
  }
});
