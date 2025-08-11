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
        borderWidth: 1,
        borderRadius: 10,
        height: scaleSize(40),
        padding: context.smallSpacing,
        borderColor: context.backgroundColor,
        backgroundColor: context.mainColor,
    },
    buttonText: {
        fontSize: context.fontSize,
        fontFamily: context.fontFamily,
        color: context.backgroundColor,
        fontWeight: "bold",
    },
    buttonLink: {
        backgroundColor: "transparent",
        borderColor: context.textColor,
        borderWidth: 0,
    },
    buttonTextLink: {
        color: context.textColor,
    },
    buttonDanger: {
        backgroundColor: context.dangerColor,
    },
    buttonTextDanger: {
        color: context.textColorInverted,
    },
    buttonInactive: {
        backgroundColor: "#f0f0f0",
        borderColor: "#A9A9A9",
    },
    buttonTextInactive: {
        color: "#A9A9A9",
    },
    inputLabel: {
        marginTop: context.smallSpacing,
        fontFamily: context.fontFamily,
        fontSize: context.fontSize,
    },
    inputText: {
        flex: 1,
        alignSelf: 'stretch',
        height: scaleSize(40),
        paddingLeft: context.smallSpacing,
        borderColor: context.textColorComplementary,
        borderRadius: context.smallSpacing,
        borderWidth: 1,
        marginTop: 0,
        fontSize: context.fontSize,
        fontFamily: context.fontFamily
    },
    inputTextError: {
        borderColor: context.dangerColor,
    },
});
