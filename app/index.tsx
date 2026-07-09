import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, Alert, ToastAndroid, Platform } from 'react-native';
import { TaskItem } from '../src/components/TaskItem';

interface Task {
  id: string;
  title: string;
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>('');

  const handleAddTask = () => {
    if (!text || text.trim() === '') {
      Alert.alert('Error', 'Task title cannot be empty.');
      return;
    }

    const newTask: Task = {
      id: Math.random().toString(),
      title: text.trim(),
    };

    setTasks((prevTasks) => [...(prevTasks ?? []), newTask]);
    setText('');

    if (Platform.OS === 'android') {
      ToastAndroid.show('Task added successfully', ToastAndroid.SHORT);
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => (prevTasks ?? []).filter((task) => task?.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Task Manager</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          placeholderTextColor="#888888"
          value={text ?? ''}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tasks ?? []}
        keyExtractor={(item) => item?.id ?? Math.random().toString()}
        renderItem={({ item }) => (
          <TaskItem
            id={item?.id}
            title={item?.title}
            onDelete={handleDeleteTask}
          />
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    fontSize: 16,
    color: '#333333',
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#007aff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 20,
  },
});