import StorageHelper from '../utils/storage.js';

export default class HistoryModel {
    constructor() {
        this.history = StorageHelper.get('app_history', []);
    }

    add(pwd) {
        if (this.history.length > 0 && this.history[0].pwd === pwd) return false;

        const entry = { id: Date.now(), pwd: pwd, timestamp: new Date().toLocaleString() };
        this.history.unshift(entry);
        if (this.history.length > 10) this.history.pop();
        
        StorageHelper.set('app_history', this.history);
        return true;
    }

    clear() {
        this.history = [];
        StorageHelper.set('app_history', this.history);
    }
    
    get() {
        return this.history;
    }
}
