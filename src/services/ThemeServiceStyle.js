import { StyleSheet, PixelRatio } from 'react-native';

const scaleSize = (size) => size * PixelRatio.getFontScale();

export const styles = (context) => StyleSheet.create({
    container: {
        backgroundColor: context.backgroundColor,
        flex: 1,
    },
    pageContainer: {
        flex: 1,
        padding: context.mediumSpacing,
        backgroundColor: context.backgroundColor,
    },
    text: {
        fontSize: context.fontSize,
        fontFamily: context.fontFamily,
    },
    paragraph: {
        fontSize: context.fontSize,
        fontFamily: context.fontFamily,
        marginBottom: 8,
    },
    fineprint: {
        color: context.textColorComplementary,
        fontSize: context.fontFineprintSize,
        fontFamily: context.fontFineprintFamily,
    },
    header: {
        fontSize: context.headerFontSize,
        color: context.mainColor,
        fontFamily: context.headerFontFamily,
        marginTop: 12,
        marginBottom: 12,
    },
    headerSecondary: {
        fontSize: context.headerFontSize * 0.875,
        color: context.mainColor,
        fontFamily: context.headerFontFamily,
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
        fontFamily: context.fontFamily,
        color: "black",
    },
    buttonDanger: {
        borderColor: context.dangerColor,
    },
    buttonTextDanger: {
        color: context.dangerColor,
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
        fontFamily: context.fontFamily,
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
        fontFamily: context.fontFamily
    },
    inputTextError: {
        borderColor: context.dangerColor,
    },
});
