/**
 * Validações de senhas, evita que dicionários sujem o strategy.
 */
export default class ValidationService {
    constructor() {
        this.dictWords = ['password', 'admin', 'qwerty', '123456', 'senha', 'root', 'iloveyou', 'welcome', 'abc'];
    }

    validateStrictRules(password, options) {
        if (options.noRep && /(.)\1{2,}/.test(password)) return false;

        if (options.noDict) {
            const lowerPass = password.toLowerCase();
            if (this.dictWords.some(word => lowerPass.includes(word))) return false;
        }

        if (options.noSeq && this._hasSequentialChars(password)) return false;

        return true;
    }

    _hasSequentialChars(str) {
        const minSeqLength = 3;
        for (let i = 0; i <= str.length - minSeqLength; i++) {
            let isForwardSeq = true;
            let isBackwardSeq = true;
            for (let j = 1; j < minSeqLength; j++) {
                const prevCode = str.charCodeAt(i + j - 1);
                const currCode = str.charCodeAt(i + j);
                if (currCode !== prevCode + 1) isForwardSeq = false;
                if (currCode !== prevCode - 1) isBackwardSeq = false;
            }
            if (isForwardSeq || isBackwardSeq) return true;
        }
        return false;
    }
}
