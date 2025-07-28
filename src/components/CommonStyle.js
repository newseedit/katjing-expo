import { StyleSheet, PixelRatio } from 'react-native';

const scaleSize = (size) => size * PixelRatio.getFontScale();


export const styles = StyleSheet.create({
    text: {
        fontSize: scaleSize(18),
        fontFamily: 'Avenir',
    },
    paragraph: {
        fontSize: scaleSize(16),
        fontFamily: 'Avenir',
        marginBottom: 8,
    },
    button: {
        borderColor: "black",
        borderWidth: 1,
        borderRadius: 10,
        height: scaleSize(44),
        width: "auto",
        backgroundColor: "#457F24",
        margin: 6,
        marginLeft: 0,
        paddingLeft: 18,
        paddingRight: 18,
    },
    buttonText: {
        fontSize: scaleSize(18),
        textAlign: "center",
        padding: 10,
        fontFamily: 'Avenir',
        color: "white",
    },
    inputLabel: {
        marginTop: 6,
        fontFamily: "Avenir",
        fontSize: scaleSize(16),
    },
    inputText: {
        height: scaleSize(40),
        paddingLeft: 6,
        borderColor: "grey",
        borderRadius: 10,
        borderWidth: 1,
        marginTop: 8,
        fontSize: scaleSize(18),
        fontFamily: "Avenir"
    },
    inputTextError: {
        borderColor: "red",
    },
    header: {
        fontSize: scaleSize(24),
        color: "#457F24",
        fontFamily: "Avenir",
        marginTop: 12,
        marginBottom: 12,
    },
    headerSecondary: {
        fontSize: scaleSize(18),
        color: "#457F24",
        fontFamily: "Avenir",
        marginTop: 12,
        marginBottom: 6,
    },
});
