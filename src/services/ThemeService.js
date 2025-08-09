import { Dimensions } from 'react-native';
import { styles as commonStyles } from './ThemeServiceStyle';
import { StyleSheet } from 'react-native';

class ThemeService {
    static getStyle(style, context = {}) {
        const commonStylesRendered = commonStyles;
        console.log('commonStylesRendered:', commonStylesRendered);
        return StyleSheet.create({
            ...commonStylesRendered,
            ...style(context, commonStylesRendered),
        });
    }

    static async isLandscape() {
        const { width, height } = Dimensions.get('window');
        console.log(`Current dimensions: width=${width}, height=${height}`);
        if (width < 1200) {
            return false;
        }
        return width > height;
    }
}

export default ThemeService;
