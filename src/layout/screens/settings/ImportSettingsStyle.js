import { StyleSheet } from 'react-native';

export const ImportSettingsStyle = (context) => StyleSheet.create({
    importContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: context.largeSpacing,
        padding: context.largeSpacing,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    headerText:{
        alignItems: 'center', 
        flex: 1,
    },
    inputText: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: context.mediumSpacing,
        marginVertical: context.smallSpacing,
        width: '80%',
    },
    buttonSpacing: {
        flexDirection: 'row',
        gap: context.mediumSpacing,
        marginTop: context.mediumSpacing,
    },


    linkContainer: {
        marginTop: context.largeSpacing,
        alignItems: 'center',
        width: '80%',
        marginBottom: context.largeSpacing,
    },

    cameraContainer: {
        marginTop: context.largeSpacing,
        alignItems: 'center',
    },


    error: { color: 'red', marginVertical: context.smallSpacing },

});