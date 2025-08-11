// Import package.json
import packageJson from './package.json';

/**
 * KATJING_VERSION
 *
 * The current version of the Katjing app.
 */
export const KATJING_VERSION = packageJson.version;
export const KATJING_COPYRIGHT_DATE = '2023-2025';

/**
 * KATJING_SETTINGS_VERSION
 *
 * This constant is used whenever saving settings to storage.
 * It is used to determine if the settings structure has changed and if an upgrade is needed.
 *
 * If the structure of settings ever changes this must be incremented.
 * 
 * ONLY INCREMENT THIS VALUE IF THE SETTINGS STRUCTURE CHANGES AND AN UPGRADE IS NEEDED!
 * This version number has nothing to do with the app version or release number.
 *
 */
export const KATJING_SETTINGS_VERSION = 1;

/**
 * THEME SETTINGS
 * These are the settings that are used to save the theme settings.
 */
export const SIZE_CONSTANT = 16;
export const THEME_CONSTANTS = {
    fontFamily: 'Avenir',
    fontSize: SIZE_CONSTANT,
    headerFontFamily: 'Avenir',
    headerFontSize: SIZE_CONSTANT * 1.5,
    fontFineprintFamily: 'Avenir',
    fontFineprintSize: SIZE_CONSTANT * 0.875,
    mainColor: '#457F24',
    mainColorComplementary: '#238323',
    secondaryColor: '#0000ff',
    secondaryColorComplementary: '#3333BB',
    backgroundColor: '#FDFDFD',
    backgroundColorComplementary: '#e8e8e8',
    textColor: '#222222',
    textColorComplementary: '#111166',
    textColorInverted: '#EEEEEE',
    dangerColor: '#ff0000',
    dangerColorComplementary: '#BB3333',
    infoColor: '#00FFFF',
    infoColorComplementary: '#33BBBB',
    smallSpacing: SIZE_CONSTANT / 2,
    mediumSpacing: SIZE_CONSTANT,
    largeSpacing: SIZE_CONSTANT * 1.5,
    logo: null, // This should be a square image
};
