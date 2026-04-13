import CryptoHelper from '../../utils/cryptoRandom.js';
import ValidationService from '../../services/ValidationService.js';

export default class RandomStrategy {
    constructor() {
        console.log("[Processamento] Instanciando RandomStrategy...");
        this.charSets = {
            upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lower: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?'
        };
        this.validationService = new ValidationService();
    }

    generate(options) {
        console.log("[Processamento] Iniciando geração rigorosa de senha com opções:", options);
        let attempts = 0;
        const maxAttempts = 50;

        while (attempts < maxAttempts) {
            let pass = this._buildBasePassword(options);
            if (this.validationService.validateStrictRules(pass, options)) {
                console.log(`[Processamento] Senha válida gerada após ${attempts + 1} tentativas.`);
                return pass;
            }
            attempts++;
        }
        console.error("[Processamento] Falha ao gerar senha estrita. Limite de tentativas excedido.");
        throw new Error('FAILED_STRICT_GEN');
    }

    _buildBasePassword(options) {
        let pool = '';
        let result = '';

        if (options.upper) { pool += this.charSets.upper; result += this.charSets.upper[CryptoHelper.getRandomInt(this.charSets.upper.length)]; }
        if (options.lower) { pool += this.charSets.lower; result += this.charSets.lower[CryptoHelper.getRandomInt(this.charSets.lower.length)]; }
        if (options.numbers) { pool += this.charSets.numbers; result += this.charSets.numbers[CryptoHelper.getRandomInt(this.charSets.numbers.length)]; }
        if (options.symbols) { pool += this.charSets.symbols; result += this.charSets.symbols[CryptoHelper.getRandomInt(this.charSets.symbols.length)]; }

        if (pool.length === 0) throw new Error('NO_CHAR_TYPES');

        const remainingLength = options.length - result.length;
        for (let i = 0; i < remainingLength; i++) {
            result += pool[CryptoHelper.getRandomInt(pool.length)];
        }

        return CryptoHelper.shuffleString(result);
    }
}
