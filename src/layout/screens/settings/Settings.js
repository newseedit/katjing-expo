import { StyleSheet, View, ScrollView } from 'react-native';
import { ItemsView } from './ItemsView';
import { SettingsView } from './SettingsView';
import { ChildUnlockComponent } from '../../../components/ChildUnlockComponent';

export function Settings() {
  return (
    <ChildUnlockComponent>
      <ScrollView style={styles.settingsContainer} keyboardShouldPersistTaps='always'>
        <View style={styles.partsContainer}>
          <View style={{ flex: 1 }}>
            <ItemsView />
          </View>
          <View style={{ flex: 1 }}>
            <SettingsView />
          </View>
        </View>
      </ScrollView>
    </ChildUnlockComponent>
  );
}


const styles = StyleSheet.create({
  settingsContainer: {
    flex: 1,
  },
  partsContainer: {
    flex: 1,
    flexDirection: 'row',
    padding: 20,
  },
});
