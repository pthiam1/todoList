import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import TodoListScreen from "./screens/TodoListScreen";
import AddTodoScreen from "./screens/AddTodoScreen";

export type RootStackParamList = {
  TodoList: undefined;
  AddTodo: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="TodoList" component={TodoListScreen} options={{ title: "Todo List" }} />
          <Stack.Screen name="AddTodo" component={AddTodoScreen} options={{ title: "Add a new Todo" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
