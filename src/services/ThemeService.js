import { Dimensions } from 'react-native';
import { styles as commonStyles } from './ThemeServiceStyle';
import { StyleSheet } from 'react-native';

class ThemeService {
    static getStyle(style, context = {}) {
        return StyleSheet.create({
            ...commonStyles(context),
            ...style(context),
        });
    }

    static isLandscape(width, height) {
        if (width < 1200) {
            return false;
        }
        return width > height;
    }
}

export default ThemeService;
