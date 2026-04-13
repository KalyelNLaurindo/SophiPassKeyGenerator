import AppStateModel from '../model/AppStateModel.js';
import View from '../view/View.js';
import I18nView from '../view/I18nView.js';
import PasswordController from './PasswordController.js';
import SettingsController from './SettingsController.js';

import i18n from '../i18n/index.js';
import ThemeService from '../services/ThemeService.js';

export default class AppController {
    constructor() {
        console.log("[Processamento] Construindo AppController e orquestrando conexões...");
        this.model = new AppStateModel();
        this.view = new View();
        this.i18nView = new I18nView();
    }
    
    async init() {
        // Inicializa serviços assíncronos
        await i18n.init();
        
        // Aplica estado inicial (Model -> View)
        ThemeService.applyTheme(this.model.theme);
        ThemeService.applyPrimaryColor(this.model.primaryColor);
        
        this.view.renderThemeIcon(this.model.theme);
        this.view.renderOptions(this.model.options);
        this.view.renderHistory(this.model.historyModel.get());
        this.i18nView.update();

        // Instancia sub-controllers passando referências cruzadas
        this.passwordController = new PasswordController(this.model, this.view);
        this.settingsController = new SettingsController(this.model, this.view, this.i18nView);
        
        console.log("[Processamento] AppController finalizado, sistema pronto aguardando ação do usuário.");
    }
}
