import i18n from '../i18n/index.js';

export default class I18nView {
    constructor() {
        this.i18nNodes = document.querySelectorAll('[data-i18n]');
        this.currentIcon = document.getElementById('currentLangIcon');
    }

    update() {
        console.log(`[Processamento] I18nView atualizando todos os textos traduzíveis...`);
        const mapLangFlags = { pt: 'br', en: 'us', es: 'es', fr: 'fr', de: 'de' };
        
        if (this.currentIcon && mapLangFlags[i18n.currentLang]) {
            this.currentIcon.src = `https://flagcdn.com/w40/${mapLangFlags[i18n.currentLang]}.png`;
        }

        this.i18nNodes.forEach(node => {
            const key = node.getAttribute('data-i18n');
            node.textContent = i18n.t(key);
        });
    }
}
