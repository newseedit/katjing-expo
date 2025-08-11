import { StyleSheet } from 'react-native';

export const itemViewStyle = (context) => ({
    itemsContainer: {
        display: "flex",
        flex: 1,
        margin: 0,
    },
    itemsHeaderContainer: {
        flex: 1,
        display: "flex",
    },
    itemsAddItemContainer: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
    },
    itemsNameContainer: {
        flex: 8,
        marginRight: context.smallSpacing,
    },
    itemsPriceContainer: {
        flex: 2,
        marginRight: context.smallSpacing,
    },
    itemsAddContainer: {
        flex: 4,
    },
    itemsListContainer: {
        flex: 1,
    },
    itemContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: context.smallSpacing,
        marginBottom: context.smallSpacing,
        borderBottomWidth: 1,
        borderBottomColor: context.backgroundColorComplementary,
        borderStyle: 'solid',

    },
    itemContainerInner: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginRight: context.mediumSpacing,
        flex: 1,
    },
    itemListName: {
        justifyContent: 'center',
        fontSize: context.fontSize,
        flex: 1,
    },
    itemListPrice: {
        fontSize: context.fontSize,
    },
    itemControlContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    itemButtonSpacing: {
        marginLeft: context.smallSpacing,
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
        backgroundColor: context.backgroundColor,
    },
    modalButtonContainer: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },


});
