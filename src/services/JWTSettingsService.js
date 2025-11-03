import { encodeSettings, decodeSettings } from 'settings-jwt-lib';

const SettingsJWTService = {
  encode: encodeSettings,
  decode: decodeSettings,
};

export default SettingsJWTService;