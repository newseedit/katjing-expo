import { StyleSheet } from 'react-native';

export const ExportSettingsStyle = (context) => StyleSheet.create({
   exportContainer: {
    padding: context.smallSpacing,
    justifyContent: 'center',
    alignItems: 'center',
  },

   qrContainer: {
    marginBottom: context.mediumSpacing,
    alignItems: 'center',
    marginTop: context.largeSpacing,
  },
 shareButtonContainer: {
    marginTop: context.mediumSpacing,
    alignItems: 'center',
    width: '50%',
    marginBottom: context.mediumSpacing,
  },
});