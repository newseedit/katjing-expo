import { StyleSheet, PixelRatio } from 'react-native';

const scaleSize = (size) => size * PixelRatio.getFontScale();

export const styles = (context) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: context.backgroundColor,
    },
    text: {
        fontSize: context.fontSize,
        fontFamily: 'Avenir',
    },
    paragraph: {
        fontSize: context.fontSize,
        fontFamily: 'Avenir',
        marginBottom: 8,
    },
    fineprint: {
        color: context.textColorComplementary,
        fontSize: context.fontSize * 0.875,
        fontFamily: 'Avenir',
    },
    header: {
        fontSize: context.headerFontSize,
        color: "#457F24",
        fontFamily: "Avenir",
        marginTop: 12,
        marginBottom: 12,
    },
    headerSecondary: {
        fontSize: context.headerFontSize * 0.875,
        color: "#457F24",
        fontFamily: "Avenir",
        marginTop: 12,
        marginBottom: 6,
    },
    button: {
        borderColor: "black",
        borderWidth: 1,
        borderRadius: 10,
        height: scaleSize(40),
        width: "auto",
        backgroundColor: "transparent",
        margin: 6,
        marginTop: 0,
        marginLeft: 0,
    },
    buttonText: {
        fontSize: scaleSize(16),
        textAlign: "center",
        padding: 10,
        fontFamily: 'Avenir',
        color: "black",
    },
    buttonDanger: {
        borderColor: "#ff0000",
    },
    buttonTextDanger: {
        color: "#ff0000",
    },
    buttonInactive: {
        backgroundColor: "#f0f0f0",
        borderColor: "#A9A9A9",
    },
    buttonTextInactive: {
        color: "#A9A9A9",
    },
    inputLabel: {
        marginTop: 6,
        fontFamily: "Avenir",
        fontSize: context.fontSize * 0.875,
    },
    inputText: {
        height: scaleSize(40),
        paddingLeft: 6,
        borderColor: "grey",
        borderRadius: 10,
        borderWidth: 1,
        marginTop: 0,
        fontSize: context.fontSize,
        fontFamily: "Avenir"
    },
    inputTextError: {
        borderColor: "red",
    },
});
