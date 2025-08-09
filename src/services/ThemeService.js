import { Dimensions } from 'react-native';
import { styles as commonStyles } from './ThemeServiceStyle';
import { StyleSheet } from 'react-native';

class ThemeService {
    static getStyle(style, context = {}) {
        if (this.isLandscape()) {
            console.log("Applying landscape styles");
            // switch to landscape mode
            context.layoutDirection = 'row';
            context.landscape = true;
        }
        return StyleSheet.create({
            ...commonStyles(context),
            ...style(context),
        });
    }

    static isLandscape() {
        const { width, height } = Dimensions.get('window');
        console.log(`Current dimensions: width=${width}, height=${height}`);
        if (width < 1200) {
            return false;
        }
        return width > height;
    }
}

export default ThemeService;
