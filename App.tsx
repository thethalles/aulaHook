import React, { useState, useReducer } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert, Switch, ScrollView, Pressable, Platform, StatusBar } from 'react-native';

const reducer = (state:any, action:any) => {
  switch(action.type){
    case 'add-new-task':
      return{
        tasks:[...state.tasks, {name:action.inputValue, isDone:false, selected:false}]
      }
    case 'toggle-select-task':
      return{
        tasks: state.tasks.map((task:any, index:number) => 
          index === action.index ? {...task, selected: !task.selected} : task
        )
      }
    case 'complete-task':
      return{
        tasks: state.tasks.map((task:any, index:number) => 
          index === action.index ? {...task, isDone: !task.isDone} : task
        )
      }
    case 'delete-selected-tasks':
      return{
        tasks: state.tasks.filter((task:any) => !task.selected)
      }
    default:
      return state
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, {tasks:[]})

  const [ inputValue, setInputValue ] = useState("")

  const handleAddTask = () => {
    if(inputValue.trim() === ''){
      Alert.alert('Aviso', 'Por favor, adicione uma tarefa válida')
      return
    }
    dispatch({type:'add-new-task',inputValue})
    setInputValue('')
  }

  const handleCompleteTask = (index: number) => {
    dispatch({type:'complete-task', index})
  }

  const handleToggleSelect = (index: number) => {
    dispatch({type:'toggle-select-task', index})
  }

  const handleDeleteSelected = () => {
    if(state.tasks.some((task:any) => task.selected)){
      Alert.alert('Confirmar', 'Deletar tarefas selecionadas?', [
        { text: 'Cancelar', onPress: () => {} },
        { text: 'Deletar', onPress: () => dispatch({type:'delete-selected-tasks'}) }
      ])
    } else {
      Alert.alert('Aviso', 'Selecione pelo menos uma tarefa para deletar')
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.inline}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.enter}
            value={inputValue}
            onChangeText={(text) => setInputValue(text)}
            placeholder="Digite uma tarefa..."
            placeholderTextColor="#999"
          ></TextInput>
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Adicionar" onPress={handleAddTask}></Button>
        </View>
      </View>   

      <ScrollView style={styles.tasksContainer}>
        {state.tasks.map((task:any, index:number) => (
          <View key={index} style={styles.taskItem}>
            <Switch
              value={task.selected}
              onValueChange={() => handleToggleSelect(index)}
              trackColor={{false: '#ccc', true: '#fff'}}
              thumbColor={task.selected ? '#5450D6' : '#999'}
            />
            <Text style={[styles.taskText, task.isDone && styles.completedTask]}>
              {task.name}
            </Text>
            <Pressable 
              style={[styles.checkbox, task.isDone && styles.checkboxChecked]}
              onPress={() => handleCompleteTask(index)}
            >
              {task.isDone && <Text style={styles.checkmark}>✓</Text>}
            </Pressable>
          </View>
        ))}
      </ScrollView>

      {state.tasks.length > 0 && (
        <Button 
          title="Deletar Selecionadas" 
          onPress={handleDeleteSelected}
          color="#FF6B6B"
        ></Button>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4939BA',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 12 : 20,
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  inputWrapper: {
    flex: 1,
  },
  enter: {
    borderColor: '#fff',
    borderWidth: 1,
    backgroundColor: "#5450D6",
    width: '100%',
    color: '#fff',
    padding: 10,
    borderRadius: 5
  },
  buttonWrapper: {
    minWidth: 90,
  },
  inline: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  },
  tasksContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 10,
    marginVertical: 20,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5450D6',
    padding: 12,
    marginVertical: 8,
    borderRadius: 5,
    borderColor: '#fff',
    borderWidth: 1,
    gap: 10,
  },
  taskText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: '#4CAF50',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});