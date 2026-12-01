/** Time for the side panel to finish closing; a popup opened earlier would be dismissed. */
const PANEL_CLOSE_MS = 300;

export async function showTimerPopup(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, PANEL_CLOSE_MS));
  // Needs a focused browser window; the toolbar icon always works.
  await chrome.action.openPopup().catch((error: unknown) => console.warn('No se pudo abrir el temporizador', error));
}
