import {FlatList, View} from "react-native";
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
        <View>
            <FlatList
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


// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         paddingTop: 65,
//         paddingBottom: 20,
//         paddingHorizontal: 20,
//         backgroundColor: COLORS.SECONDARY_BG_COLOR
//     },
//     mainContent: {
//         alignItems: 'center',
//         gap: 5
//     },
//     counter: {
//         marginTop: 20,
//         alignItems: 'center',
//     },
// })


export default TodoList