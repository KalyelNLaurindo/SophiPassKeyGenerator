import EventEmitter from '../patterns/observer/EventEmitter.js';
import StorageHelper from '../utils/storage.js';
import HistoryModel from './HistoryModel.js';
import PasswordGeneratorFactory from '../services/PasswordGeneratorService.js';

export default class AppStateModel extends EventEmitter {
    constructor() {
        super();
        console.log("[Processamento] Inicializando AppStateModel...");
        this.options = StorageHelper.get('app_options', {
            length: 16, upper: true, lower: true, numbers: true, symbols: true,
            noSeq: true, noRep: true, noDict: true
        });
        
        this.historyModel = new HistoryModel();
        this.currentPassword = "";
        this.theme = StorageHelper.get('app_theme', 'light');
        this.primaryColor = StorageHelper.get('app_color', '#000000');
    }

    updateOption(key, value) {
        this.options[key] = value;
        StorageHelper.set('app_options', this.options);
        this.emit('optionsUpdated', this.options);
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        StorageHelper.set('app_theme', this.theme);
        this.emit('themeUpdated', this.theme);
    }

    setPrimaryColor(color) {
        this.primaryColor = color;
        StorageHelper.set('app_color', color);
        this.emit('colorUpdated', color);
    }

    generateNewPassword() {
        try {
            const generator = PasswordGeneratorFactory.createGenerator('strict');
            this.currentPassword = generator.generate(this.options);
            
            if(this.historyModel.add(this.currentPassword)) {
                this.emit('historyUpdated', this.historyModel.get());
            }
            
            this.emit('passwordGenerated', { success: true, pwd: this.currentPassword });
        } catch (error) {
            console.error("[Processamento] Erro crítico capturado durante a geração", error);
            let msgType = error.message === 'NO_CHAR_TYPES' ? 'errNoType' : 'errGenerate';
            this.emit('passwordGenerated', { success: false, errorType: msgType });
        }
    }

    clearHistory() {
        this.historyModel.clear();
        this.emit('historyUpdated', this.historyModel.get());
    }
}
