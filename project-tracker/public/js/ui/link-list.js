// A list of links (an item's files to print, js/tracker/item-sheet.js and add-sheet.js): a row per link. While editing,
// each has × to remove it, and "Add a link" adds a row; read-only (waiting to print), each has Copy (to paste it into
// the slicer) and Open (in the browser, for a web address).
import { cleanUrl, MAX_LINKS } from '../shared/tracker.js';
import { icon } from './icons.js';
import { toast } from './toast.js';

/**
 * Puts text on the clipboard. The direct http address has no clipboard API (it needs https), so it falls back to
 * selecting the field and the browser's copy command. Returns whether it worked.
 * @param {string} value
 * @param {HTMLInputElement} field  holds the same text
 */
async function copy(value, field) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    field.select();
    const copied = document.execCommand('copy');
    field.setSelectionRange(0, 0);
    field.blur();
    return copied;
  }
}

/**
 * @param {HTMLElement} box  where the rows and "Add a link" go
 * @param {{ copy?: boolean }} [options]  copy: Copy and Open on every row (the add sheet has neither)
 */
export function createLinkList(box, { copy: copyable = true } = {}) {
  let readOnly = false;
  const rows = () => [...box.querySelectorAll('.link-field')];
  const inputs = () => rows().map((row) => /** @type {HTMLInputElement} */ (row.querySelector('input')));

  function rowHtml() {
    return `<div class="link-field">
      <input type="text" maxlength="300" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
        placeholder="Link to the file to print" aria-label="Link to a file to print">
      ${copyable ? `<button type="button" class="link-copy" data-copy aria-label="Copy the link" title="Copy">${icon('copy')}</button>
        <a class="link-copy" data-open target="_blank" rel="noopener noreferrer" aria-label="Open the link" title="Open" hidden>${icon('open')}</a>` : ''}
      <button type="button" class="link-remove" data-remove aria-label="Remove this link">${icon('close')}</button>
    </div>`;
  }

  /** Open: for a web address (a path to a file, e.g. on a NAS, can't open in a browser: Copy only). */
  function renderOpen(row) {
    const open = row.querySelector('[data-open]');
    if (!(open instanceof HTMLAnchorElement)) return;
    const url = cleanUrl(row.querySelector('input').value);
    open.hidden = !url;
    if (url) open.href = url;
  }

  /** "Add a link": while editing, once every link field has one in it (no second empty one), and while there's room. */
  function renderAdd() {
    const add = box.querySelector('[data-add]');
    const empty = inputs().some((input) => !input.value.trim());
    if (add instanceof HTMLElement) add.hidden = readOnly || empty || rows().length >= MAX_LINKS;
  }

  function addRow(value = '') {
    box.querySelector('[data-add]').insertAdjacentHTML('beforebegin', rowHtml());
    const input = inputs().at(-1);
    input.value = value;
    input.readOnly = readOnly;
    renderOpen(rows().at(-1));
    renderAdd();
    return input;
  }

  box.addEventListener('input', (e) => {
    const row = e.target instanceof Element ? e.target.closest('.link-field') : null;
    if (row) renderOpen(row);
    renderAdd();                                   // typed into the empty one: room for another
  });

  box.innerHTML = `<button type="button" class="link-add" data-add>${icon('plus')}<span>Add a link</span></button>`;

  box.addEventListener('click', async (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest('[data-add]')) return addRow().focus();
    const row = target?.closest('.link-field');
    if (!row) return;
    const input = /** @type {HTMLInputElement} */ (row.querySelector('input'));
    if (target.closest('[data-remove]')) {
      if (rows().length > 1) row.remove();
      else input.value = '';                     // the last row stays, empty, to type into
      return renderAdd();
    }
    if (target.closest('[data-copy]')) {
      const value = input.value.trim();
      if (!value) return input.focus();
      toast((await copy(value, input)) ? 'Link copied' : 'Could not copy: select the link and copy it', { icon: 'copy' });
    }
  });

  return {
    /**
     * Shows these links: one row each (and one empty row to type into, when editing and there are none).
     * Read-only: just the links, each with Copy.
     * @param {string[]} links
     */
    set(links, { readOnly: fixed = false } = {}) {
      readOnly = fixed;
      box.classList.toggle('read-only', readOnly);
      for (const row of rows()) row.remove();
      for (const link of links) addRow(link);
      if (!links.length && !readOnly) addRow();
      renderAdd();
    },
    /** The links typed, without the empty ones. */
    value: () => inputs().map((input) => input.value.trim()).filter(Boolean),
  };
}
