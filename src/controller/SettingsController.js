import ThemeService from '../services/ThemeService.js';
import i18n from '../i18n/index.js';

export default class SettingsController {
    constructor(model, view, i18nView) {
        this.model = model;
        this.view = view;
        this.i18nView = i18nView;

        // Binds da View para o Model
        this.view.bindOptionsChangeEvent((key, value) => this.model.updateOption(key, value));
        this.view.bindThemeToggleEvent(() => this.model.toggleTheme());
        this.view.bindColorChangeEvent((color) => this.model.setPrimaryColor(color));
        
        this.view.bindLangChangeEvent(async (lang) => {
            const success = await i18n.setLang(lang);
            if(success) this.i18nView.update();
        });

        // Listener de eventos do model
        this.model.on('themeUpdated', (theme) => {
            ThemeService.applyTheme(theme);
            this.view.renderThemeIcon(theme);
        });

        this.model.on('colorUpdated', (color) => {
            ThemeService.applyPrimaryColor(color);
        });
    }
}
