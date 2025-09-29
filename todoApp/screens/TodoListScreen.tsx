/**
 * Auteur: Thiam Papa
 * Description: Écran principal affichant la liste des tâches
 */
import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import * as SecureStore from "expo-secure-store";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { useFocusEffect } from "@react-navigation/native";

type Props = NativeStackScreenProps<RootStackParamList, "TodoList">;

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "TODOS";

export default function TodoListScreen({ navigation }: Props) {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Fonction pour charger les todos
  const loadTodos = async () => {
    try {
      const data = await SecureStore.getItemAsync(STORAGE_KEY);
      if (data) {
        const parsedTodos = JSON.parse(data);
        if (Array.isArray(parsedTodos)) {
          setTodos(parsedTodos);
        }
      }
    } catch (error) {
      console.error("Erreur lors du chargement des todos:", error);
    }
  };

  // Charger les todos au montage du composant
  useEffect(() => {
    loadTodos();
  }, []);

  // Recharger les todos à chaque fois que l'écran devient actif
  useFocusEffect(
    React.useCallback(() => {
      loadTodos();
    }, [])
  );

  // Sauvegarde à chaque modification
  useEffect(() => {
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const removeAll = () => {
    Alert.alert("Confirmation", "Supprimer toutes les tâches ?", [
      { text: "Annuler", style: "cancel" },
      { text: "OK", onPress: () => setTodos([]) },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const renderTodo = ({ item }: { item: Todo }) => (
    <Swipeable
      renderRightActions={() => (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteTodo(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      )}
    >
      <TouchableOpacity onPress={() => toggleTodo(item.id)} style={styles.todo}>
        <Text style={item.completed ? styles.completed : styles.pending}>
          {item.text}
        </Text>
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <View style={styles.container}>
      <Button title="ADD A NEW TODO" onPress={() => navigation.navigate("AddTodo")} />
      <Button title="REMOVE TODOS" color="red" onPress={removeAll} />

      <Text style={styles.sectionTitle}>Pending</Text>
      <FlatList
        data={todos.filter((t) => !t.completed)}
        renderItem={renderTodo}
        keyExtractor={(item) => item.id}
      />

      <Text style={styles.sectionTitle}>Completed</Text>
      <FlatList
        data={todos.filter((t) => t.completed)}
        renderItem={renderTodo}
        keyExtractor={(item) => item.id}
      />

      {/* en pied de page "create by Thiam Papa" */}
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <Text style={{ fontStyle: "italic", color: "gray" }}>Created by Thiam Papa</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  sectionTitle: { fontSize: 20, marginTop: 20, marginBottom: 8 },
  todo: { padding: 12, borderWidth: 1, marginVertical: 4, borderRadius: 4 },
  pending: { fontSize: 16 },
  completed: { fontSize: 16, textDecorationLine: "line-through", color: "gray" },
  deleteButton: { backgroundColor: "red", justifyContent: "center", alignItems: "center", width: 80 },
  deleteText: { color: "white", fontWeight: "bold" },
});
