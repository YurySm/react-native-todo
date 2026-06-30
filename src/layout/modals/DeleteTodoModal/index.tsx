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
                <StyledText variant={'heading'}>Delete todo</StyledText>
                <StyledText variant="subTitle">
                    Are you sure you want to delete this todo?
                </StyledText>
                <View style={styles.btnsContainer}>
                    <StyledButton
                        variant={'secondary'}
                        label={'Cancel'}
                        onPress={onClose}/>

                    <StyledButton
                        label={'Delete'}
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