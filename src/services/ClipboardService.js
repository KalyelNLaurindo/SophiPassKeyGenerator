export default class ClipboardService {
    static async copyToClipboard(text) {
        if (!text) {
            console.log("[Processamento] Cópia abortada: texto vazio.");
            return false;
        }
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                console.log("[Processamento] Cópia efetuada com a API moderna de Clipboard.");
                return true;
            } else {
                console.log("[Processamento] Cópia efetuada usando fallback (document.execCommand).");
                const textArea = document.createElement("textarea");
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("copy");
                textArea.remove();
                return true;
            }
        } catch (err) {
            console.error("[Processamento] Erro no fluxo de cópia", err);
            return false;
        }
    }
}
