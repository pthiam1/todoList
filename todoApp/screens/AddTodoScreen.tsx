/**
 * Auteur: Thiam Papa
 * Description: Écran pour ajouter une nouvelle tâche
 * utilise SecureStore pour stocker les tâches de manière sécurisée.
 * 
 */
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import * as SecureStore from "expo-secure-store";

// Fonction simple pour générer un ID unique
const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

type Props = NativeStackScreenProps<RootStackParamList, "AddTodo">;

const STORAGE_KEY = "TODOS";

export default function AddTodoScreen({ navigation }: Props) {
  const [task, setTask] = useState("");

  const addTodo = async () => {
    if (task.trim()) {
      try {
        const stored = await SecureStore.getItemAsync(STORAGE_KEY);
        let todos: any[] = [];
        if (stored) {
          try {
            todos = JSON.parse(stored);
            if (!Array.isArray(todos)) {
              todos = [];
            }
          } catch {
            todos = [];
          }
        }
        const newTodo = { id: generateId(), text: task, completed: false };
        todos.push(newTodo);
        await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(todos));
        setTask("");
        navigation.goBack();
      } catch (error) {
        console.error("Error adding todo:", error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a task"
        value={task}
        onChangeText={setTask}
      />
      <Button title="ADD" onPress={addTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontSize: 18, marginBottom: 8 },
  input: { borderWidth: 1, padding: 12, borderRadius: 4, marginBottom: 12 },
});
