import { ColorSchemeName } from 'react-native';

export const Colors = {
    light: {
        background: '#ffffff',
        text: '#000000',
        tint: '#2f95dc',
        tabIconDefault: '#ccc',
        tabIconSelected: '#2f95dc',
        card: '#ffffff',
        border: '#e0e0e0',
    },
    dark: {
        background: '#1a1a1a',
        text: '#ffffff',
        tint: '#fff',
        tabIconDefault: '#888',
        tabIconSelected: '#fff',
        card: '#2a2a2a',
        border: '#444',
    },
};

export type ThemeColors = typeof Colors.light;

export function getTheme(theme: ColorSchemeName): ThemeColors {
    return theme === 'dark' ? Colors.dark : Colors.light;
}

export default Colors;