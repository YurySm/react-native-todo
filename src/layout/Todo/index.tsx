import {Todo} from "@/types/todo";
import StyledText from "@/components/StyledText";
import {StyleSheet, Vibration, View} from "react-native";
import {COLORS} from "@/constants/ui";
import StyledButton from "@/components/StyledButton";
import StyledCheckbox from "@/components/StyledCheckbox";
import {useState} from "react";
import EditTodoModal from "@/layout/modals/EditTodoModal";
import DeleteTodoModal from "@/layout/modals/DeleteTodoModal";

interface TodoProps {
    todo: Todo
    onDeleteTodo: (id: number) => void
    onCheckTodo: (id: number) => void
    onUpdateTodo: (id: number, title: string) => void
}

const TodoItem = ({todo, onCheckTodo, onDeleteTodo, onUpdateTodo}: TodoProps)=> {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

    const onPressCheck = () => {
        onCheckTodo(todo.id)
    }

    const onPressDelete = () => {
        setIsDeleteModalOpen(true)
    }

    const onPressUpdate = () => {
        setIsEditModalOpen(true)
    }

    const onUpdate = (title: string) => {
        onUpdateTodo(todo.id, title)
    }

    const onDelete = () => {
        onDeleteTodo(todo.id)
        Vibration.vibrate(50)
    }

    return (
        <View style={styles.container}>
            <View style={styles.wrapp}>
                <StyledCheckbox
                    onCheck={onPressCheck}
                    checked={todo.isCompleted}/>
                <StyledText style={{
                    textDecorationLine: todo.isCompleted ? 'line-through' : 'none',
                    fontSize: 20
                }}>{todo.title}</StyledText>
            </View>

            <View style={styles.wrapp}>
                <StyledButton size={'small'} icon={'pencil'} onPress={onPressUpdate}/>

                <EditTodoModal
                    title={todo.title}
                    isOpen={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    onUpdate={onUpdate}/>

                <StyledButton
                    size={'small'}
                    icon={'trash'}
                    variant={'danger'}
                    onPress={onPressDelete}
                />

                <DeleteTodoModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onDelete={onDelete}/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginTop: 5,
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.SECONDARY_BG_COLOR
    },
    wrapp: {
        gap: 15,
        flexDirection: 'row',
        alignItems: 'center',
    }
})

export default TodoItem