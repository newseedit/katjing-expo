import {
    View,
    Text,
    Pressable,
    StyleSheet
} from 'react-native';
import { THEME_CONSTANTS } from '../../AppConstants';

const CustomRadioButton = ({ label, selected, onPress, showRedDotted }) => {
    return (
        <Pressable 
            onPress={onPress}
            style={[styles.radioButtonContainer]}
        >
            <View style={[styles.radioButton, selected && styles.radioButtonSelected, showRedDotted && styles.errorBorder]}>
                {selected ? <View style={[styles.radioButtonInner]} /> : null }
            </View>
            <Text style={styles.radioButtonLabel}>{label}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    radioButtonContainer: {
        flexDirection: 'row',
        marginVertical: THEME_CONSTANTS.smallSpacing,
    },
    radioButton: {
        height: THEME_CONSTANTS.fontSize * 1.4,
        width: THEME_CONSTANTS.fontSize * 1.4,
        borderRadius: THEME_CONSTANTS.fontSize * 0.75,
        borderWidth: 2,
        borderColor: THEME_CONSTANTS.fontColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioButtonSelected: {
        borderColor: THEME_CONSTANTS.mainColor,
    },
    radioButtonInner: {
        height: THEME_CONSTANTS.fontSize * 0.625,
        width: THEME_CONSTANTS.fontSize * 0.625,
        borderRadius: THEME_CONSTANTS.fontSize * 0.3125,
        backgroundColor: THEME_CONSTANTS.mainColor,
    },
    radioButtonLabel: {
        marginLeft: THEME_CONSTANTS.smallSpacing,
        fontSize: THEME_CONSTANTS.fontSize,
    },
    errorBorder: {
        borderWidth: 2,
        borderColor: THEME_CONSTANTS.dangerColor,
        borderStyle: 'dotted',
        borderRadius: THEME_CONSTANTS.fontSize * 0.4,
    }
});

export default CustomRadioButton;