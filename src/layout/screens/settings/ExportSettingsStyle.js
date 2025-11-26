import { StyleSheet } from 'react-native';

export const ExportSettingsStyle = (context) => StyleSheet.create({
  exportContainer: {
    padding: context.smallSpacing,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  headerText: {
    alignItems: 'center',
    flex: 1,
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