/**
 * Helpers adicionais orientados ao DOM.
 */
export default class DOMHelpers {
    static createElement(tag, className, textContent = '') {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (textContent) el.textContent = textContent;
        return el;
    }
}
