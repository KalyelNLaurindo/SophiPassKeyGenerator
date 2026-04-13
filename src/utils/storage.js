/**
 * Gerencia o acesso ao localStorage de forma segura isolando try/catch
 */
export default class StorageHelper {
    static get(key, defaultValue = null) {
        console.log(`[Processamento] Lendo do localStorage: ${key}`);
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error("[Processamento] Erro ao ler localStorage", e);
            return defaultValue;
        }
    }
    
    static set(key, value) {
        console.log(`[Processamento] Salvando no localStorage: ${key}`);
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error("[Processamento] Erro ao salvar localStorage", e);
        }
    }
}
