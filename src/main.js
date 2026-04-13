import AppController from './controller/Controller.js';

window.onload = async () => {
    const app = new AppController();
    await app.init();

    // PWA Service Worker Registration
    if ('serviceWorker' in navigator) {
        try {
            // Em caso de rodar usando live-server ou servidor web real
            await navigator.serviceWorker.register('./service-worker.js');
            console.log('[PWA] Service Worker registrado com sucesso');
        } catch(e) {
            console.log('[Processamento] Service Worker skip (arquivo não encontrado no protocolo C: / blob ou restrições CORS)');
        }
    }
};
