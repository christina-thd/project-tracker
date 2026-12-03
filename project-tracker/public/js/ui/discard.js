// "Discard changes?": asked when a sheet with unsaved changes is being closed by hand (js/ui/sheet.js). A small card in
// the middle of the screen, over that sheet; Keep editing (or a tap beside it, back, Escape) leaves everything as it
// was, Discard throws the changes away and closes it. The page needs the #discardLayer markup (index.html).
import { $ } from '../shared/dom.js';
import { createSheet, setDiscardQuestion } from './sheet.js';

let answer = null;                                 // the question waiting for an answer
let discard = false;

const sheet = createSheet($('discardLayer'), {
  // answers once this sheet has gone (one step back in history), so the sheet that asked can close next
  onClose: () => {
    answer?.(discard);
    answer = null;
  },
});

$('discardGo').addEventListener('click', () => {
  discard = true;
  sheet.close();
});

setDiscardQuestion(() => {
  discard = false;
  /** @type {HTMLElement} */ (document.activeElement)?.blur?.();   // hide the keyboard: it's a question, not typing
  return new Promise((resolve) => {
    answer = resolve;
    sheet.open();
  });
});
