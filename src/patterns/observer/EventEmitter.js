/**
 * Classe base para implementar o padrão Observer.
 * Permite desacoplamento entre Model e View ou entre serviços.
 */
export default class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, listener) {
        console.log(`[Processamento] Registrando observer no evento: ${event}`);
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(listener);
    }

    emit(event, data) {
        console.log(`[Processamento] Emitindo evento: ${event}`);
        if (this.events[event]) {
            this.events[event].forEach(listener => listener(data));
        }
    }
}
