import {StatusBar, StyleSheet, View} from "react-native";
import Header from "@/layout/Header";
import {COLORS} from "@/constants/ui";
import TodoList from "@/layout/TodoList";
import TodoCreator from "@/layout/TodoCreator";
import useTodos from "@/hooks/useTodos";

export default function Index() {
    const {todos, completedTodos, addTodo, onCheckTodo, onDeleteTodo, onUpdateTodo} = useTodos()

    return (
        <View style={styles.container}>
          <StatusBar barStyle="light-content" />

          <Header totalTodos={todos.length} completedTodos={completedTodos.length}/>

          <TodoCreator
              onAddTodo={addTodo}
          />

          <TodoList
              todos={todos}
              onDeleteTodo={onDeleteTodo}
              onCheckTodo={onCheckTodo}
              onUpdateTodo={onUpdateTodo}
          />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: COLORS.PRIMARY_BG_COLOR
  },
});
