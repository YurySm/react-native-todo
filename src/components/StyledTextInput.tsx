import {StyleSheet, TextInput, TextInputProps} from "react-native";
import {COLORS} from "@/constants/ui";

type StyledTextInputProps = TextInputProps;

const StyledTextInput = ({style, ...props}: StyledTextInputProps) => {
    return  <TextInput style={[styles.base, style]} {...props} placeholderTextColor={COLORS.PRIMARY_BORDER_COLOR}/>;
};

const styles = StyleSheet.create({
    base: {
        color: COLORS.PRIMARY_TEXT,
        padding: 10,
        borderRadius: 7,
        borderColor: COLORS.PRIMARY_BORDER_COLOR,
        borderWidth: 1,
        fontSize: 18,
        lineHeight: 24,
    }
})

export default StyledTextInput;

