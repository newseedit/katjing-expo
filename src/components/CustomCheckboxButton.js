import {
    View,
    Text,
    Pressable,
    StyleSheet
} from 'react-native';
import { THEME_CONSTANTS } from '../../AppConstants';

const CustomCheckboxButton = ({ label, selected, onPress, showRedDotted }) => {

    const checkboxCheckContent = () => {
        if (selected) {
            return (<Text style={styles.checkboxButtonInner}>✓</Text>);
        }
        else {
            return null;
        }
    };
    return (
        <Pressable
            onPress={onPress}
            style={[styles.checkboxButtonContainer]}
        >
            <View style={[styles.checkboxButton, selected && styles.checkboxButtonSelected, showRedDotted && styles.errorBorder]}>
                {checkboxCheckContent()}
            </View>
            <Text style={styles.checkboxButtonLabel}>{label}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    checkboxButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: THEME_CONSTANTS.smallSpacing,
    },
    checkboxButton: {
        height: THEME_CONSTANTS.fontSize * 1.5,
        width: THEME_CONSTANTS.fontSize * 1.5,
        borderRadius: 2,
        borderWidth: 2,
        borderColor: THEME_CONSTANTS.fontColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxButtonSelected: {
        borderColor: THEME_CONSTANTS.mainColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxButtonInner: {
        fontSize: THEME_CONSTANTS.fontSize,
        color: THEME_CONSTANTS.mainColor,
        fontWeight: 'bold',
    },
    checkboxButtonLabel: {
        marginLeft: THEME_CONSTANTS.smallSpacing,
        fontSize: THEME_CONSTANTS.fontSize,
    },
    errorBorder: {
        borderColor: THEME_CONSTANTS.dangerColor,
        borderStyle: 'dotted',
    },
});

export default CustomCheckboxButton;