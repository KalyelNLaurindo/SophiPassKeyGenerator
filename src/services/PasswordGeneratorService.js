import RandomStrategy from '../patterns/strategy/RandomStrategy.js';
import PassphraseStrategy from '../patterns/strategy/PassphraseStrategy.js';

export default class PasswordGeneratorFactory {
    static createGenerator(type = 'strict') {
        console.log(`[Processamento] Factory requisitada para criar gerador do tipo: ${type}`);
        switch (type) {
            case 'passphrase': 
                return new PassphraseStrategy();
            case 'strict': 
            default: 
                return new RandomStrategy();
        }
    }
}
