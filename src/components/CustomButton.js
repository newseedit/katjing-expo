import {
    Text,
    Pressable,
    StyleSheet
} from 'react-native';
import { Entypo } from "@expo/vector-icons";
import { THEME_CONSTANTS } from '../../AppConstants';

const CustomButton = ({ label, icon, onPress, styleContainer, styleLabel }) => {

    const includeIcon = (icon) => {
        const color = styleLabel?.color || THEME_CONSTANTS.textColor;
        const size = (styleLabel?.fontSize + 4) || THEME_CONSTANTS.fontSize + 4;
        if (icon) {
            return <Entypo 
                name={icon}
                size={size}
                color={color}
                style={styles.buttonIcon}
             />
        }
    };

    return (
        <Pressable onPress={onPress} style={[styles.buttonContainer, styleContainer]}>
            {includeIcon(icon)}
            <Text style={[styles.buttonLabel, styleLabel]}>{label}</Text>
        </Pressable>
    );
};

// These are defaults and will always be overridden by the styles passed in
const styles = StyleSheet.create({
    buttonContainer: {
        padding: THEME_CONSTANTS.smallSpacing,
        paddingLeft: THEME_CONSTANTS.mediumSpacing,
        paddingRight: THEME_CONSTANTS.mediumSpacing,
        borderRadius: THEME_CONSTANTS.smallSpacing,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: THEME_CONSTANTS.textColor,
        backgroundColor: 'transparent',
    },
    buttonIcon: {
        marginRight: THEME_CONSTANTS.smallSpacing,
    },
    buttonLabel: {
        color: THEME_CONSTANTS.textColor,
        fontSize: THEME_CONSTANTS.fontSize,
    },
});

export default CustomButton;
