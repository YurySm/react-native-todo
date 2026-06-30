import {TouchableOpacity} from "react-native";
import {COLORS} from "@/constants/ui";
import Ionicons from "@react-native-vector-icons/ionicons";

interface StyledCheckboxProps {
    checked?: boolean;
    onCheck?: () => void;
};

const StyledCheckbox = ({checked, onCheck}: StyledCheckboxProps) => {
    return          (
        <TouchableOpacity
            onPress={onCheck}
        >
            <Ionicons name={checked ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={checked ? COLORS.SUCCESS_COLOR : COLORS.PRIMARY_BORDER_COLOR} />
        </TouchableOpacity>
    )
};

export default StyledCheckbox;

