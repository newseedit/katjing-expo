import {
    Text,
    Pressable,
    StyleSheet
} from 'react-native';
import { AntDesign } from "@expo/vector-icons";
import { THEME_CONSTANTS } from '../../AppConstants';

const CustomButton = ({ label, icon, onPress, styleContainer, styleLabel }) => {

    // Helper to get value from styleLabel (array or object)
    const getStyleValue = (style, key, fallback) => {
        if (Array.isArray(style)) {
            for (let i = style.length - 1; i >= 0; i--) {
                if (style[i] && style[i][key] !== undefined) {
                    return style[i][key];
                }
            }
        } else if (style && style[key] !== undefined) {
            return style[key];
        }
        return fallback;
    };

    const includeIcon = () => {
        const color = getStyleValue(styleLabel, 'color', THEME_CONSTANTS.textColor);
        const size = getStyleValue(styleLabel, 'fontSize', THEME_CONSTANTS.fontSize);
        if (icon) {
            return <AntDesign
                name={icon}
                size={size}
                color={color}
                style={styles.buttonIcon}
            />
        }
    };

    const includeSpacing = () => {
        if (icon && label) {
            return <Text style={{ width: THEME_CONSTANTS.smallSpacing }} />;
        }
        return null;
    };

    const includeLabel = () => {
        if (label) {
            return <Text style={[styles.buttonLabel, styleLabel]}>{label}</Text>;
        }
    };

    return (
        <Pressable onPress={onPress} style={[styles.buttonContainer, styleContainer]}>
            {includeIcon()}
            {includeSpacing()}
            {includeLabel()}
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
    },
    buttonLabel: {
        color: THEME_CONSTANTS.textColor,
        fontSize: THEME_CONSTANTS.fontSize,
    },
});

export default CustomButton;
