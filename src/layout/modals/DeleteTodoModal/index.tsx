import {StyleSheet, View} from "react-native";
import StyledModal from "@/components/StyledModal";
import StyledText from "@/components/StyledText";
import StyledButton from "@/components/StyledButton";

interface DeleteTodoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onDelete: () => void;
}

const DeleteTodoModal = ({isOpen, onClose, onDelete}: DeleteTodoModalProps) => {
    return (
        <StyledModal isOpen={isOpen} onClose={onClose}>
            <View style={styles.content}>
                <StyledText variant={'heading'}>Удалить задачу</StyledText>
                <StyledText variant="subTitle">
                    Вы действительно хотите удалить задачу?
                </StyledText>
                <View style={styles.btnsContainer}>
                    <StyledButton
                        variant={'secondary'}
                        label={'Отмена'}
                        onPress={onClose}/>

                    <StyledButton
                        label={'Удалить'}
                        variant={'danger'}
                        onPress={onDelete}
                    />
                </View>
            </View>
        </StyledModal>
    )
}

const styles = StyleSheet.create({
    content: {
        gap: 20
    },
    btnsContainer: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15
    }
})

export default DeleteTodoModal