import {StyleSheet, View} from "react-native";
import StyledModal from "@/components/StyledModal";
import StyledText from "@/components/StyledText";
import StyledTextInput from "@/components/StyledTextInput";
import {useEffect, useState} from "react";
import StyledButton from "@/components/StyledButton";

interface EditTodoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (title: string) => void;
    title: string;
}

const EditTodoModal = ({isOpen, onClose, onUpdate, title}: EditTodoModalProps) => {
    const [updatedTitle, setUpdatedTitle] = useState(title)

    const onPressSave = () => {
        if (!updatedTitle) return;

        onUpdate(updatedTitle)
        onClose()
    }
    useEffect(() => {
        setUpdatedTitle(title)
    }, [isOpen]);

    return (
        <StyledModal
            isOpen={isOpen}
            onClose={onClose}
        >
            <View style={styles.content}>
                <StyledText variant={'heading'}>Edit todo</StyledText>
                <View style={styles.inputContainer}>
                    <StyledTextInput
                        value={updatedTitle}
                        onChangeText={setUpdatedTitle}
                        placeholder={'Edit todo...'} />

                    <View style={styles.btnsContainer}>
                        <StyledButton
                            variant={'secondary'}
                            label={'Cancel'}
                            onPress={onClose}/>

                        <StyledButton
                            label={'Save'}
                            onPress={onPressSave}
                            disabled={!updatedTitle}
                        />
                    </View>
                </View>
            </View>
        </StyledModal>
    )
}

const styles = StyleSheet.create({
    content: {
        gap: 20
    },
    inputContainer: {
        minHeight: 60
    },
    btnsContainer: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15
    }
})

export default EditTodoModal;