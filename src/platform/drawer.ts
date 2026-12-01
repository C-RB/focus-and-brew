/** The collapsible sidebar drawn inside web pages: how the popup and the sidebar talk to it. */
export type DrawerRequest = { type: 'drawer:ping' } | { type: 'drawer:open' };

const CLOSE = 'focus-brew:close-drawer';

/** Inside the drawer the side panel page lives in a frame. */
export const inDrawer = (): boolean => window.top !== window;

/** From the popup: resolves false where no drawer can exist, e.g. the new tab page. */
export async function askDrawer(tabId: number, request: DrawerRequest): Promise<boolean> {
  try {
    return (await chrome.tabs.sendMessage(tabId, request)) === true;
  } catch {
    return false;
  }
}

/** In the content script. */
export function onDrawerRequest(handler: (request: DrawerRequest) => void): void {
  chrome.runtime.onMessage.addListener((request: DrawerRequest, _sender, respond) => {
    if (!request.type.startsWith('drawer:')) return;
    handler(request);
    respond(true);
  });
}

/** From inside the frame. The message carries no data, so any origin may receive it. */
export function requestDrawerClose(): void {
  window.parent.postMessage(CLOSE, '*');
}

/** In the content script: only the drawer's own frame may close it. */
export function onDrawerClose(frame: HTMLIFrameElement, handler: () => void): void {
  window.addEventListener('message', (event) => {
    if (event.source === frame.contentWindow && event.data === CLOSE) handler();
  });
}
