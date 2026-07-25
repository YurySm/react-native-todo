import {FlatList, ScrollView, View} from "react-native";
import {Todo} from "@/types/todo";
import TodoItem from "@/layout/Todo";
import {useState} from "react";

interface TodoListProps {
    todos: Todo[]
    onDeleteTodo: (id: number) => void
    onCheckTodo: (id: number) => void
    onUpdateTodo: (id: number, title: string) => void
}

const TodoList = ({todos, onCheckTodo, onDeleteTodo, onUpdateTodo}: TodoListProps)=> {
    return (
        <View style={{flex: 1}}>
            <FlatList<Todo>
                showsVerticalScrollIndicator={false}
                data={todos}
                keyExtractor={(todo) => todo.id.toString()}
                renderItem={({item}) => (
                    <TodoItem
                        todo={item}
                        onDeleteTodo={onDeleteTodo}
                        onCheckTodo={onCheckTodo}
                        onUpdateTodo={onUpdateTodo}
                    />
                )}
            />
        </View>
    );
}

export default TodoList