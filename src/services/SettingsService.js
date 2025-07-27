import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'settings';

const SettingsService = {
    async save(settings, force = false) {
        console.log("Saving settings:", settings);
        if (force || await this.isDirty(settings)) {
            console.log("Saving dirty, saving settings:", settings);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        }
    },

    async load() {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    },

    async clear() {
        await AsyncStorage.removeItem(STORAGE_KEY);
    },

    async isDirty(settings) {
        const currentSettings = await this.load();
        if (!currentSettings) return true;

        for (const key in settings) {
            if (settings[key] !== currentSettings[key]) {
                console.log(`Setting ${key} is dirty: ${settings[key]} !== ${currentSettings[key]}`);
                return true;
            }
        }
        return false;
    }
};

export default SettingsService;