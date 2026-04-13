export default class View {
    constructor() {
        console.log("[Processamento] Construindo View e capturando elementos do DOM...");
        this.elements = {
            html: document.documentElement,
            output: document.getElementById('passwordOutput'),
            btnCopy: document.getElementById('btnCopy'),
            btnGenerate: document.getElementById('btnGenerate'),
            optLength: document.getElementById('optLength'),
            lengthDisplay: document.getElementById('lengthDisplay'),
            checkboxes: document.querySelectorAll('.options-group input[type="checkbox"]'),
            historyList: document.getElementById('historyList'),
            btnClearHistory: document.getElementById('btnClearHistory'),
            themeToggle: document.getElementById('themeToggle'),
            colorCircles: document.querySelectorAll('.color-circle'),
            snackbar: document.getElementById('snackbar')
        };
    }

    bindGenerateEvent(handler) { if(this.elements.btnGenerate) this.elements.btnGenerate.addEventListener('click', handler); }
    bindCopyEvent(handler) { if(this.elements.btnCopy) this.elements.btnCopy.addEventListener('click', handler); }
    bindClearHistoryEvent(handler) { if(this.elements.btnClearHistory) this.elements.btnClearHistory.addEventListener('click', handler); }
    bindThemeToggleEvent(handler) { if(this.elements.themeToggle) this.elements.themeToggle.addEventListener('click', handler); }
    
    bindLangChangeEvent(handler) {
        const langOptions = document.querySelectorAll('.lang-option');
        langOptions.forEach(opt => {
            opt.addEventListener('click', (e) => handler(e.currentTarget.dataset.lang));
        });
    }
    
    bindColorChangeEvent(handler) {
        this.elements.colorCircles.forEach(circle => {
            circle.addEventListener('click', (e) => handler(e.target.dataset.color));
        });
    }

    bindOptionsChangeEvent(handler) {
        if(this.elements.optLength) {
            this.elements.optLength.addEventListener('input', (e) => {
                this.elements.lengthDisplay.textContent = e.target.value;
                handler('length', parseInt(e.target.value));
            });
        }
        this.elements.checkboxes.forEach(chk => {
            chk.addEventListener('change', (e) => {
                const optKey = e.target.id.replace('opt', '');
                const key = optKey.charAt(0).toLowerCase() + optKey.slice(1);
                handler(key, e.target.checked);
            });
        });
    }

    renderOptions(options) {
        if(this.elements.optLength) this.elements.optLength.value = options.length;
        if(this.elements.lengthDisplay) this.elements.lengthDisplay.textContent = options.length;

        const mapKeys = {
            'optUpper': options.upper, 'optLower': options.lower,
            'optNumbers': options.numbers, 'optSymbols': options.symbols,
            'optNoSeq': options.noSeq, 'optNoRep': options.noRep, 'optNoDict': options.noDict
        };

        this.elements.checkboxes.forEach(chk => {
            if (mapKeys[chk.id] !== undefined) chk.checked = mapKeys[chk.id];
        });
    }

    renderPassword(pwd) {
        if(this.elements.output) this.elements.output.textContent = pwd;
    }

    renderHistory(historyArray) {
        if(!this.elements.historyList) return;
        this.elements.historyList.innerHTML = '';
        historyArray.forEach(item => {
            const li = document.createElement('li');
            li.className = 'history-item';

            const pwdSpan = document.createElement('span');
            pwdSpan.textContent = item.pwd;

            const dateSpan = document.createElement('span');
            dateSpan.className = 'history-date';
            dateSpan.textContent = item.timestamp;

            li.appendChild(pwdSpan);
            li.appendChild(dateSpan);
            this.elements.historyList.appendChild(li);
        });
    }

    renderThemeIcon(theme) {
        if(!this.elements.themeToggle) return;
        const icon = theme === 'light' ? 'dark_mode' : 'light_mode';
        this.elements.themeToggle.querySelector('span').textContent = icon;
    }

    showSnackbar(msg, isError = false) {
        const snackbar = this.elements.snackbar;
        if(!snackbar) return;
        snackbar.textContent = msg;
        snackbar.className = isError ? "show error" : "show";
        setTimeout(() => { snackbar.className = snackbar.className.replace("show", ""); }, 3000);
    }
}
