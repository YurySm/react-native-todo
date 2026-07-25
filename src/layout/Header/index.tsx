import {StyleSheet, View} from "react-native";
import StyledText from "@/components/StyledText";
import {COLORS} from "@/constants/ui";
import {getFullFormattedDate} from "@/helpers/date";

interface HeaderProps {
    totalTodos: number
    completedTodos: number
}

export default function Header({completedTodos, totalTodos}: HeaderProps) {
    const formatedDate = getFullFormattedDate(new Date())

    return (
        <View style={styles.container}>
            <View style={styles.mainContent}>
                <StyledText variant={'title'}>Список задач</StyledText>
                <StyledText variant={'heading'}>{formatedDate}</StyledText>
            </View>

            <View style={styles.counter}>
                <StyledText variant={'subTitle'}>Выполнено: {completedTodos} / {totalTodos}</StyledText>
            </View>

        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        paddingTop: 65,
        paddingBottom: 10,
        paddingHorizontal: 20,
        backgroundColor: COLORS.SECONDARY_BG_COLOR
    },
    mainContent: {
        alignItems: 'center',
        gap: 5
    },
    counter: {
        marginTop: 20,
        // alignItems: 'center',
    },
})
