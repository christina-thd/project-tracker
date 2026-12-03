// Line icons (24×24, drawn with the current text color; css/base.css styles svg.icon).

const PATHS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  // a test tube: ready to test
  flask: '<path d="M9 3h6M10 3v6.5L5.2 17.8A2.2 2.2 0 0 0 7.1 21h9.8a2.2 2.2 0 0 0 1.9-3.2L14 9.5V3"/><path d="M7.5 15h9"/>',
  note: '<path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01"/>',
  // a curved arrow back: a test that didn't pass goes back to Todo
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  // a cube: 3D printing
  cube: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  // a spool seen from the side: a print's filament
  spool: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/>',
  // a pencil: edit
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  // an arrow out of a box: opens a link in the browser
  open: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  // an arrow head to the right: opens something
  next: '<path d="m9 6 6 6-6 6"/>',
  // two chain links: a link (to the file to print)
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
  // two overlapping sheets: copy
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  // an arrow to the left: sending something back
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  // six dots: a grip to drag something by
  grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
  // a storage box: the backlog
  box: '<path d="M3 5h18v4H3z"/><path d="M5 9v10h14V9"/><path d="M10 13h4"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  // </> : a project's code repository
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  offline: '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 4.2-2.6M19 12.9a10 10 0 0 0-2.2-1.6M2 9.3a15 15 0 0 1 4.3-2.8M22 9.3A15 15 0 0 0 10.5 5.1"/><path d="M12 20h.01"/>',
};

// GitHub's mark (a filled shape, unlike the line icons above): for a project's GitHub repo
const GITHUB_MARK = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49'
  + '-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51'
  + '-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0'
  + ' 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73'
  + '.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z';

/** An icon as HTML, e.g. icon('plus'). */
export function icon(name) {
  if (name === 'github') {
    return `<svg class="icon icon-filled" viewBox="0 0 16 16" aria-hidden="true"><path d="${GITHUB_MARK}"/></svg>`;
  }
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name] ?? ''}</svg>`;
}

/** Each status's icon: todo an empty circle, test a test tube, done a check, backlog a box. */
export const STATUS_ICONS = Object.freeze({ todo: 'circle', test: 'flask', done: 'check', backlog: 'box' });

/**
 * Puts its status's icon in front of every [data-status] button and column dot inside `root` (tabs, the add and
 * item sheets' status pickers, the column headings). Runs once at start: the markup is in index.html.
 * @param {ParentNode} root
 */
export function addStatusIcons(root) {
  for (const el of root.querySelectorAll('.segmented > [data-status], .column-dot')) {
    const status = el instanceof HTMLElement && (el.dataset.status ?? el.closest('[data-status]')?.getAttribute('data-status'));
    if (STATUS_ICONS[status]) el.insertAdjacentHTML('afterbegin', icon(STATUS_ICONS[status]));
  }
}
