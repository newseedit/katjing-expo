import { StyleSheet } from 'react-native';

export const settingsViewStyle = (context) => StyleSheet.create({
    paymentNumberAndNameContainer: {
        display: "flex",
        flexDirection: "row",
        marginTop: context.smallSpacing,
    },
    paymentMessageContainer: {
        marginTop: context.smallSpacing,
    },
    roundUpContainer: {
        marginTop: context.smallSpacing,
    },
    roundUpCheckbox: {
        marginTop: context.smallSpacing,
        marginBottom: context.smallSpacing,
    },
    childLockContainer: {
        marginTop: context.smallSpacing,
        marginBottom: context.smallSpacing,
    },
    childLockButtonsContainer: {
        flex: 1,
        alignSelf: "flex-start",
    },
    exportButtonsContainer: {
        flex: 1,
        alignSelf: "flex-start",
        marginBottom: context.mediumSpacing,
    },
    importButtonsContainer: {
        flex: 1,
        alignSelf: "flex-start",
    },
    languageOptionsContainer: {
        display: "flex",
        flexDirection: "row",
        marginTop: context.smallSpacing,
    },
    languageOptionFlag:{
        width: 45,
        height: 30,
        marginTop: 0,
        marginLeft: 0,
        marginRight: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    dangerZoneButtonsContainer:{
        flex: 1,
        alignSelf: "flex-start",
        marginBottom: context.mediumSpacing,
    }
});
