/**
 * Criptografia Helper 
 * Garante entropia real O(1) por caractere. Não usa Math.random().
 */
export default class CryptoHelper {
    static getRandomInt(max) {
        console.log(`[Processamento] Gerando número aleatório criptograficamente seguro sem viés (max: ${max})`);
        const array = new Uint32Array(1);
        // 4294967296 é o número de valores que cabem em um Uint32, previne Modulo Bias com Rejection Sampling
        const maxValid = 4294967296 - (4294967296 % max);
        let randomValue;
        do {
            window.crypto.getRandomValues(array);
            randomValue = array[0];
        } while (randomValue >= maxValid);
        return randomValue % max;
    }

    static shuffleString(str) {
        console.log("[Processamento] Embaralhando string de caracteres...");
        const arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = this.getRandomInt(i + 1);
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    }
}
