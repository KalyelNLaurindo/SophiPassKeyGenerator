import StorageHelper from '../utils/storage.js';

export default class ThemeService {
    static applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    static applyPrimaryColor(color) {
        document.documentElement.style.setProperty('--md-sys-color-primary', color);
        document.documentElement.style.setProperty('--md-sys-color-primary-container', color + '40');
    }
}
