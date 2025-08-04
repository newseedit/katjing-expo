// Import package.json
import packageJson from './package.json';

// CONSTANT_CASE
export const PRIMARY_COLOR = '#FF0000';
export const FONT_SIZE = 18;
export const FONT_FAMILY = 'Avenir';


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
