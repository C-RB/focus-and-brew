/** Replaces the native title with the design's tooltip, which can also name a shortcut. */
export function withTooltip(element: HTMLElement, text: string, shortcut?: string): HTMLElement {
  element.removeAttribute('title');
  element.dataset['tip'] = shortcut ? `${text}  ·  ${shortcut}` : text;
  return element;
}
