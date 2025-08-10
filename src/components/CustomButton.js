import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import { Entypo } from "@expo/vector-icons";


const CustomButton = ({ label, icon, onPress, styleContainer, styleLabel }) => {

    const includeIcon = (icon) => {
        if (icon) {
            return <View style={styles.iconContainer}>{icon}</View>;
        }
    };

    return (
        <TouchableOpacity onPress={onPress} style={[styles.buttonContainer, styleContainer]}>
            {includeIcon(icon)}
            <Text style={[styles.buttonLabel, styleLabel]}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        padding: 12,
        borderRadius: 8,
        backgroundColor: '#007BFF',
        alignItems: 'center',
    },
    buttonLabel: {
        color: '#FFFFFF',
        fontSize: 16,
    },
});

export default CustomButton;
