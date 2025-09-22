import React, {
  useContext,
  useState,
  useMemo,
} from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  SafeAreaView,
} from "react-native";
import { ItemsView } from './ItemsView';
import { SettingsView } from './SettingsView';
import { ChildUnlockComponent } from '../../../components/ChildUnlockComponent';
import ThemeService from "../../../services/ThemeService";
import { ThemeContext } from "../../../context/ThemeContext";

export function Settings() {

  /**
   * OK - so there is a problem with handling landscape changes and it takes
   * a lot of code to do it without remounting the component and keeping it
   * efficient. I'd would have loved this to be part of the context but it is
   * too slow.
   */

  const { width, height } = useWindowDimensions();
  const { themeSettings } = useContext(ThemeContext);
  const [vw, setVw] = useState(width);
  const [vh, setVh] = useState(height);
  const [ themeSettingsState, setThemeSettingsState ] = useState(themeSettings);

  const landscape = ThemeService.isLandscape(vw, vh);

  const styles = useMemo(() => {
    const newThemeSettingsState = {
      ...themeSettingsState,
      layoutDirection: landscape ? "row" : "column",
      landscape,
    }
    setThemeSettingsState(newThemeSettingsState);
    return ThemeService.getStyle(settingsStyle, newThemeSettingsState);
  }, [themeSettings, landscape, vw, vh]);

  return (
    <View
      style={styles.container}
      key={landscape ? "land" : "port"} // tvingar remount vid byte
      onLayout={e => {
        const { width: w, height: h } = e.nativeEvent.layout;
        setVw(w); setVh(h);
      }}
    >
      <ChildUnlockComponent>
        <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.settingsContainer}
          keyboardShouldPersistTaps='handled'
          contentContainerStyle={{ paddingBottom: 64 }} // Add extra space at the end
        >
          <View style={styles.partsContainer}>
            <View style={styles.partItemContainer}>
              <ItemsView />
            </View>
            <View style={styles.partSettingsContainer}>
              <SettingsView />
            </View>
          </View>
        </ScrollView>
        </SafeAreaView>
      </ChildUnlockComponent>
    </View>
  );
}


const settingsStyle = (context) => StyleSheet.create({
  settingsContainer: {
    flex: 1,
    padding: context.landscape ? context.mediumSpacing : context.smallSpacing,
    backgroundColor: context.backgroundColor,
  },
  partsContainer: {
    flex: 1,
    flexDirection: context.layoutDirection,
  },
  partItemContainer: {
    flex: 1,
    marginRight: context.landscape ? context.mediumSpacing : 0,
  },
  partSettingsContainer: {
    flex: 1,
    marginLeft: context.landscape ? context.mediumSpacing : 0,
  },
});
