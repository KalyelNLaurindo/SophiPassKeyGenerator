import CryptoHelper from '../../utils/cryptoRandom.js';

export default class PassphraseStrategy {
    constructor() {
        console.log("[Processamento] Instanciando PassphraseStrategy...");
        this.wordList = ['horse', 'battery', 'staple', 'correct', 'purple', 'monkey', 'dishwasher', 'sophi', 'pass'];
    }

    generate(options) {
        // Ignora a maioria das regras restritivas e junta N palavras aleatórias
        let phrase = [];
        const wordsCount = Math.max(3, Math.floor(options.length / 5)); // aproximação de tamanho
        
        for (let i = 0; i < wordsCount; i++) {
            const word = this.wordList[CryptoHelper.getRandomInt(this.wordList.length)];
            phrase.push(options.upper ? word.toUpperCase() : word);
        }
        
        return phrase.join('-');
    }
}
