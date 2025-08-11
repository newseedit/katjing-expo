import { StyleSheet } from 'react-native';
import { styles as commonStyles } from '../../../components/CommonStyle';
import merge from 'deepmerge';

const mergedStyles = merge(commonStyles, {
    settingsContainer: {
        flex: 4,
        marginLeft: 20,
        marginRight: 25,
    },
    settingsPaymentHeader: {
        ...commonStyles.header,
    },
    paymentOptionsContainer: {
    },
    paymentOptionsRadioButtons: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        marginTop: 10,
    },
    paymentNumberAndNameContainer: {
        display: "flex",
        flexDirection: "row",
        marginTop: 12,
    },
    paymentMessageContainer: {
        marginTop: 12, 
    },
    roundUpContainer: {
        marginTop: 12,
    },
    roundUpCheckbox: {
        marginTop: 12,
        marginBottom: 12,
    },
    childLockContainer: {
        marginTop: 12,
        marginBottom: 12,
    },
    childLockButtonsContainer: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        marginTop: 12,
    },
    languageOptionsContainer: {
        display: "flex",
        flexDirection: "row",
        marginTop: 12,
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
});

export const styles = StyleSheet.create(mergedStyles);