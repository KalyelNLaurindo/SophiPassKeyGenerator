import StorageHelper from '../utils/storage.js';

class I18nService {
    constructor() {
        this.dictionary = {};
        this.currentLang = 'pt';
        
        // Mapeamento das siglas simples para nomes de arquivos
        this.langFiles = {
            'pt': 'pt-BR.json',
            'en': 'en-US.json',
            'es': 'es-ES.json',
            'fr': 'fr-FR.json',
            'de': 'de-DE.json'
        };
    }

    async init() {
        console.log("[Processamento] Inicializando I18nService...");
        const savedLang = StorageHelper.get('app_lang');
        
        if (savedLang && this.langFiles[savedLang]) {
            this.currentLang = savedLang;
        } else {
            const browserLang = navigator.language.slice(0, 2);
            this.currentLang = this.langFiles[browserLang] ? browserLang : 'en';
        }
        await this._loadDictionary();
        console.log(`[Processamento] Idioma configurado: ${this.currentLang}`);
    }

    async setLang(lang) {
        console.log(`[Processamento] Trocando idioma para: ${lang}`);
        if (this.langFiles[lang]) {
            this.currentLang = lang;
            StorageHelper.set('app_lang', lang);
            await this._loadDictionary();
            return true;
        }
        return false;
    }

    async _loadDictionary() {
        if (!this.dictionary[this.currentLang]) {
            try {
                const response = await fetch(`./src/i18n/locales/${this.langFiles[this.currentLang]}`);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                this.dictionary[this.currentLang] = await response.json();
            } catch (error) {
                console.error("[Processamento] Falha ao carregar arquivo de idioma, fallback para stubs em memória.", error);
                this.dictionary[this.currentLang] = { "appTitle": "SophiPass" }; // Fallback trivial
            }
        }
    }

    t(key) {
        if(this.dictionary[this.currentLang] && this.dictionary[this.currentLang][key]) {
            return this.dictionary[this.currentLang][key];
        }
        return key;
    }
}

export default new I18nService();
