/** Label of the modifier key for keyboard shortcuts ("Cmd" glyph on Apple devices, otherwise "Ctrl"). */
export const MOD_KEY_LABEL =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent) ? '⌘' : 'Ctrl';

/** Window event that opens the command palette (dispatched by the Hero "or press Ctrl K" hint). */
export const OPEN_PALETTE_EVENT = 'portfolio:open-palette';
