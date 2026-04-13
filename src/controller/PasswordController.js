import ClipboardService from '../services/ClipboardService.js';
import i18n from '../i18n/index.js';

export default class PasswordController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.view.bindGenerateEvent(() => this.model.generateNewPassword());
        
        this.view.bindCopyEvent(async () => {
            const pwd = this.model.currentPassword;
            const success = await ClipboardService.copyToClipboard(pwd);
            if(success) {
                this.view.showSnackbar(i18n.t('msgCopied'), false);
            }
        });

        // Eventos vindos do model relacionados à senha
        this.model.on('passwordGenerated', (result) => {
            if (result.success) {
                this.view.renderPassword(result.pwd);
            } else {
                this.view.showSnackbar(i18n.t(result.errorType), true);
            }
        });

        this.model.on('historyUpdated', (history) => {
            this.view.renderHistory(history);
        });
        
        this.view.bindClearHistoryEvent(() => this.model.clearHistory());
    }
}
