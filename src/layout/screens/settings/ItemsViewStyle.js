import { StyleSheet } from 'react-native';
import { styles as commonStyles } from '../../../components/CommonStyle';
import merge from 'deepmerge';

const mergedStyles = merge(commonStyles, {
    itemsContainer: {
        display: "flex",
        flex: 1,
        marginLeft: 20,
        marginRight: 25,
    },
    itemsHeaderContainer: {
        flex: 1,
        marginTop: 10,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    itemsAddItemContainer: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    itemsNameContainer: {
        flex: 7,
        marginRight: 12,
    },
    itemsPriceContainer: {
        flex: 1,
        marginRight: 12,
    },
    itemsAddContainer: {
        flex: 3,
    },
    itemsListContainer: {
        flex: 1,
    },
    itemContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: 'darkgray',
        borderStyle: 'solid',

    },
    itemContainerInner: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginRight: 14,
        flex: 1,
    },
    itemListName: {
        justifyContent: 'center',
        fontSize: commonStyles.text.fontSize,
        flex: 1,
    },
    itemListPrice: {
        fontSize: commonStyles.text.fontSize,
    },
    itemControlContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    modalContainer: {
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        height: 300,
        width: '60%',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '10%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'white',
    },
    modalButtonContainer: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },


});

export const styles = StyleSheet.create(mergedStyles);