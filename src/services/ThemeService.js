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

    static isLandscape() {
        const { width, height } = Dimensions.get('window');
        if (width < 1200) {
            return false;
        }
        return width > height;
    }
}

export default ThemeService;
