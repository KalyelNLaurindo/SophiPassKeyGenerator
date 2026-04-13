/**
 * Classe base Singleton para garantir que serviços tenham apenas uma instância.
 */
export default class Singleton {
    constructor() {
        if (new.target === Singleton) {
            throw new Error("Cannot instantiate Singleton directly.");
        }
        if (new.target._instance) {
            return new.target._instance;
        }
        new.target._instance = this;
    }
}
