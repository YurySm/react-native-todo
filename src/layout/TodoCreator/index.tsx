import {Keyboard, StyleSheet, View} from "react-native";
import StyledButton from "@/components/StyledButton";
import StyledTextInput from "@/components/StyledTextInput";
import {useState} from "react";

interface TodoCreatorProps {
    onAddTodo: (title: string) => void
}

const TodoCreator = ({onAddTodo}: TodoCreatorProps)=> {
    const [text, setText] = useState('')

    const onPressAdd = () => {
        if (!text) {
            return
        }
        Keyboard.dismiss()
        onAddTodo(text)
        setText('')
    }

    return (
        <View style={styles.container}>
            <StyledTextInput
                placeholder={'Введите задачу...'}
                value={text}
                onChangeText={setText}
                style={{flex: 1}}
            />

            <StyledButton label={'+'} onPress={onPressAdd} disabled={!text} size={'large'}/>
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
        // backgroundColor: COLORS.SECONDARY_BG_COLOR,
        gap: 10
    }
})

export default TodoCreator