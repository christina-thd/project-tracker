// Bottom sheets. The page needs, per sheet:
//   <div class="layer" hidden><div class="backdrop" data-close></div><section class="sheet">…</section></div>
// Sheets can stack (a project's sheet opens on top of the project list); the back button, or closeTopSheet(),
// closes the top one.
// [data-close] closes it on tap; dragging [data-drag] (its top) down far enough, or flicking it, does too. A sheet with
// unsaved changes asks "Discard changes?" before any of those (and the back button) closes it.
import { closest } from '../shared/dom.js';
import { goBack, pushBack } from './back.js';

const DRAG_START_PX = 8;            // movement before a touch counts as a drag (so taps still work)
const CLOSE_DISTANCE_PX = 110;
const CLOSE_SPEED = 0.6;            // px per ms: a quick flick closes even when short

let open = 0;                       // sheets open right now: the page doesn't scroll behind them
const stack = [];                   // the open sheets, newest last
let pageY = 0;                      // where the page was scrolled to when the first sheet opened

function lockPage() {
  pageY = window.scrollY;
  document.body.style.top = `-${pageY}px`;
  document.body.classList.add('locked');
}

function unlockPage() {
  document.body.classList.remove('locked');
  document.body.style.top = '';
  window.scrollTo(0, pageY);        // back where it was
}

/** Swipe down to close: the sheet follows the finger, then closes or springs back. */
function enableDragToClose(panel, close) {
  let drag = null;
  let justDragged = false;

  panel.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || !closest(e, '[data-drag]')) return;
    drag = { id: e.pointerId, startY: e.clientY, startTime: e.timeStamp, moved: false, dy: 0 };
  });

  panel.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = Math.max(0, e.clientY - drag.startY);
    if (!drag.moved) {
      if (dy < DRAG_START_PX) return;
      drag.moved = true;
      try {
        panel.setPointerCapture(e.pointerId);        // keep following the finger outside the handle
      } catch {
        // the pointer is already gone: the drag still works while it's over the sheet
      }
      panel.classList.add('dragging');
      /** @type {HTMLElement} */ (document.activeElement)?.blur?.();   // hide the keyboard
    }
    drag.dy = dy;
    panel.style.transform = `translateY(${dy}px)`;
  });

  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { moved, dy, startTime } = drag;
    drag = null;
    if (!moved) return;
    justDragged = true;                              // the click that follows isn't a tap
    panel.classList.remove('dragging');
    const speed = dy / Math.max(1, e.timeStamp - startTime);
    if (dy > CLOSE_DISTANCE_PX || speed > CLOSE_SPEED) {
      panel.style.transform = 'translateY(100%)';    // carry on sliding down from where the finger left it
      close();
    } else {
      panel.style.transform = '';                    // spring back
    }
  }
  panel.addEventListener('pointerup', end);
  panel.addEventListener('pointercancel', end);

  panel.addEventListener('click', (e) => {
    if (!justDragged) return;
    justDragged = false;
    e.stopPropagation();
    e.preventDefault();
  }, true);
}

// Asks before throwing away what was typed (js/ui/discard.js); set by setDiscardQuestion, to keep this file free of it
let askToDiscard = async () => true;
/** @param {() => Promise<boolean>} ask  resolves true to discard, false to keep editing */
export function setDiscardQuestion(ask) {
  askToDiscard = ask;
}

/**
 * @param {HTMLElement} layer
 * @param {{ onClose?: () => void, isDirty?: () => boolean }} [options]
 *   onClose: called when it starts closing
 *   isDirty: something changed and not saved yet: closing it by hand (Close, a swipe, back, Escape) asks to discard it
 *   first. close() itself, after saving or deleting, doesn't ask.
 */
export function createSheet(layer, { onClose, isDirty } = {}) {
  const panel = /** @type {HTMLElement} */ (layer.querySelector('.sheet'));
  let isOpen = false;
  let closing = false;              // going back is asynchronous: don't go back twice
  let asking = false;               // "Discard changes?" is open on top

  function hide() {
    isOpen = false;
    closing = false;
    stack.splice(stack.indexOf(sheet), 1);
    if (--open === 0) unlockPage();
    layer.classList.remove('open');
    const done = () => {
      if (isOpen) return;
      layer.hidden = true;
      panel.style.transform = '';
    };
    panel.addEventListener('transitionend', done, { once: true });
    setTimeout(done, 400);                          // in case the transition doesn't run
    onClose?.();
  }

  /** Unsaved changes: asks first, and closes only once they're discarded (keep editing: it stays as it is). */
  async function closeByHand() {
    if (!isOpen || closing || asking) return;
    if (!isDirty?.()) return sheet.close();
    asking = true;
    panel.style.transform = '';                     // a swipe that let go springs back while it asks
    const discard = await askToDiscard();
    asking = false;
    if (discard) sheet.close();
  }

  // The back button has already gone back past the sheet's entry when this runs: with unsaved changes it puts the
  // entry back and asks, instead of closing. Right after, not now: js/ui/back.js is still going through its entries.
  function onBack() {
    if (!closing && isDirty?.()) {
      setTimeout(() => {
        pushBack(onBack);
        closeByHand();
      }, 0);
      return;
    }
    hide();
  }

  const sheet = {
    get isOpen() {
      return isOpen;
    },

    open() {
      if (isOpen) return;
      isOpen = true;
      if (open++ === 0) lockPage();
      stack.push(sheet);
      pushBack(onBack);
      panel.style.transform = '';
      layer.hidden = false;
      void panel.offsetHeight;                      // apply the closed position first, so it slides in
      layer.classList.add('open');
    },

    /** Closes through history, so the entry added by open() goes away too. Doesn't ask (after saving, deleting…). */
    close() {
      if (!isOpen || closing) return;
      closing = true;
      goBack();
    },

    /** Closes as Close, a swipe or Escape do: asks first when there are unsaved changes. */
    closeByHand,
  };

  layer.addEventListener('click', (e) => {
    if (closest(e, '[data-close]')) closeByHand();
  });
  enableDragToClose(panel, closeByHand);

  return sheet;
}

/** Closes the sheet on top, if one is open (Escape on a PC); asks first when it has unsaved changes. */
export function closeTopSheet() {
  stack.at(-1)?.closeByHand();
}
