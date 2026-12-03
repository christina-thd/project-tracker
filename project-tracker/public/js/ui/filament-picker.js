// A print's filament (3D printing projects, js/tracker/add-sheet.js and item-sheet.js), both parts optional: a row
// that shows the one picked ("Filament · ● PETG, Orange ›") and opens the Filament sheet on top: materials in a grid
// (PLA then normal or matte; Other for any other one, typed in), and colors, each with its name under it ("Other" opens the phone's color picker for any other color). Picks show
// straight away; Done (or back, or a swipe) closes it. Read-only, the row just shows the filament: a dot and its name.
import { $, escapeHtml } from '../shared/dom.js';
import { filamentName, PRINT_COLORS, PRINT_MATERIALS } from '../shared/tracker.js';
import { icon } from './icons.js';
import { createSheet } from './sheet.js';

/** @typedef {{ material: string, color: string }} Filament */

const dot = (color) => (color ? `<span class="color-dot" style="--swatch: ${color}"></span>` : '');

// The one Filament sheet, shared by every row: it changes the filament of the row that opened it
let sheet = null;
let open = null;                                   // { value: Filament, other: boolean, onChange(value) } while it's open
const OTHER = 'other';                             // the "Other" cell: a material typed in
/** The field for another material. */
const otherInput = () => /** @type {HTMLInputElement} */ ($('filamentOther'));
const listed = (material) => material === '' || PRINT_MATERIALS.includes(material);

function renderSheet() {
  const { material, color } = open.value;
  // PLA, normal or matte, is one cell (its finish is picked under the grid); "Other" is any other one, typed in
  const pla = material === 'PLA' || material === 'PLA Matte';
  const other = open.other;
  const picked = (value) => (value === 'PLA' ? pla : value === OTHER ? other : !other && value === material);
  const cell = (value, label) => `<button type="button" class="material${picked(value) ? ' selected' : ''}" data-material="${value}"
    role="radio" aria-checked="${picked(value)}">${label}</button>`;
  $('filamentMaterials').innerHTML = `${cell('', 'None')}${PRINT_MATERIALS.filter((m) => m !== 'PLA Matte').map((m) => cell(m, m)).join('')}${
    cell(OTHER, 'Other')}`;
  $('filamentOther').hidden = !other;
  $('filamentFinish').hidden = !pla;
  for (const button of $('filamentFinish').querySelectorAll('[data-material]')) {
    const on = button.getAttribute('data-material') === material;
    button.classList.toggle('selected', on);
    button.setAttribute('aria-checked', String(on));
  }
  const custom = color && !PRINT_COLORS.some((c) => c.hex === color);
  const named = (hex, name, extra = '') => `<button type="button" class="named-color" data-color="${hex}" role="radio"
    aria-checked="${hex === color}"><span class="swatch${extra}${hex === color ? ' selected' : ''}" style="--swatch: ${hex || 'transparent'}"></span>
    <span>${name}</span></button>`;
  $('filamentColors').innerHTML = `${named('', 'None', ' none')}${PRINT_COLORS.map((c) => named(c.hex, c.name)).join('')}
    <label class="named-color"><span class="swatch other${custom ? ' selected' : ''}"${custom ? ` style="--swatch: ${color}"` : ''}></span>
      <span>Other</span><input type="color" value="${custom ? color : '#ffffff'}" aria-label="Another color"></label>`;
}

function change(part) {
  open.value = { ...open.value, ...part };
  open.onChange(open.value);
  renderSheet();
}

function setUpSheet() {
  sheet = createSheet($('filamentLayer'), { onClose: () => { open = null; } });
  $('filamentLayer').addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    const material = target?.closest('[data-material]');
    if (material && open) {
      const picked = material.getAttribute('data-material');
      if (picked === OTHER) {                      // any other material: typed into the field under the grid
        open.other = true;
        renderSheet();
        otherInput().value = listed(open.value.material) ? '' : open.value.material;
        change({ material: otherInput().value.trim() });
        $('filamentOther').focus();
        return;
      }
      // tapping PLA again keeps its finish (matte stays matte); the finish buttons change it
      if (picked === 'PLA' && material.classList.contains('material') && !open.other && open.value.material.startsWith('PLA')) return;
      open.other = false;
      return change({ material: picked });
    }
    const color = target?.closest('[data-color]');
    if (color && open) change({ color: color.getAttribute('data-color') });
  });
  $('filamentOther').addEventListener('input', () => {
    if (open) change({ material: otherInput().value.trim() });
  });
  $('filamentOther').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('filamentOther').blur();
  });
  $('filamentLayer').addEventListener('change', (e) => {
    if (open && e.target instanceof HTMLInputElement && e.target.type === 'color') change({ color: e.target.value.toLowerCase() });
  });
}

/** @param {HTMLElement} box  where the row goes */
export function createFilamentPicker(box) {
  /** @type {Filament} */
  let value = { material: '', color: '' };
  let readOnly = false;

  function render() {
    const name = filamentName(value);
    box.innerHTML = readOnly
      ? (name ? `<span class="color-chip">${dot(value.color)}${escapeHtml(name)}</span>` : '')
      : `<button type="button" class="filament-row" aria-haspopup="dialog">
          <span class="filament-row-label">${icon('spool')}Filament</span>
          <span class="filament-row-value">${dot(value.color)}${escapeHtml(name || 'None')}${icon('next')}</span></button>`;
  }

  box.addEventListener('click', (e) => {
    if (readOnly || !(e.target instanceof Element) || !e.target.closest('.filament-row')) return;
    if (!sheet) setUpSheet();
    open = { value, other: !listed(value.material), onChange: (picked) => { value = picked; render(); } };
    otherInput().value = open.other ? value.material : '';
    renderSheet();
    sheet.open();
  });

  return {
    /** Shows a filament (either part '' for none); read-only just shows it. */
    set({ material = '', color = '' } = {}, { readOnly: fixed = false } = {}) {
      value = { material, color };
      readOnly = fixed;
      render();
    },
    get value() {
      return value;
    },
  };
}
