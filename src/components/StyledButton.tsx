import {StyleSheet, TouchableOpacity, TouchableOpacityProps} from "react-native";
import {COLORS} from "@/constants/ui";
import StyledText from "@/components/StyledText";
import Ionicons from "@react-native-vector-icons/ionicons";
import type {IoniconsIconName} from "@react-native-vector-icons/ionicons";


interface StyledButtonProps extends TouchableOpacityProps {
    label?: string;
    icon?: IoniconsIconName,
    size?: 'default' | 'large' | 'small';
    variant?: 'primary' | 'danger' | 'secondary';
}

const StyledButton = ({label, icon, size = 'default', variant, disabled, style, ...props}: StyledButtonProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.base,
                size === 'small' && styles.small,
                size === 'large' && styles.large,
                variant === 'danger' && styles.danger,
                variant === 'secondary' && styles.secondary,
                disabled && styles.disabled,
                style
            ]}
            {...props}
        >
            {
                !!label && <StyledText variant={size === 'large' ? "heading" : 'small'}>{label}</StyledText>
            }
            {
                !!icon && <Ionicons name={icon} size={12} color={COLORS.PRIMARY_TEXT} />
            }

        </TouchableOpacity>
    )
};

const styles = StyleSheet.create({
    base: {
        backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
        paddingVertical: 7,
        paddingHorizontal: 15,
        borderRadius: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    small: {
        paddingHorizontal: 10,
        borderRadius: 3
    },
    large: {
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 8
    },
    danger: {
        backgroundColor: COLORS.PRIMARY_RED_BUTTON,
    },
    secondary: {
        backgroundColor: COLORS.SECONDARY_BG_COLOR,
        borderColor: COLORS.PRIMARY_ACTIVE_BUTTON,
        borderWidth: 1
    },
    disabled: {
        opacity: 0.7,
    },
})

export default StyledButton;

