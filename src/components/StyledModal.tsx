import {Modal, Pressable, StyleSheet, TouchableWithoutFeedback, View} from "react-native";
import {COLORS} from "@/constants/ui";
import {PropsWithChildren} from "react";

interface StyledModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const StyledModal = ({isOpen, onClose, children}: PropsWithChildren<StyledModalProps>) => {
    return (
        <Modal
            visible={isOpen}
            onRequestClose={onClose}
            animationType={'fade'}
            transparent={true}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.modalOverlay}>
                    <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
                        <View style={styles.modalContent}>
                            {children}
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalContent: {
        padding: 20,
        borderRadius: 10,
        width: '90%',
        backgroundColor: COLORS.PRIMARY_BG_COLOR
    }
})

export default StyledModal;