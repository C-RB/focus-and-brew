/**
 * Chrome adds content scripts only to pages loaded after the extension. Without this,
 * tabs that were already open show no mini player until they are reloaded.
 */
export async function injectIntoOpenTabs(): Promise<void> {
  const tabs = await chrome.tabs.query({ url: ['http://*/*', 'https://*/*'] });
  await Promise.all(
    tabs.map(({ id, discarded }) => {
      // A discarded tab gets the script when Chrome loads it again.
      if (id === undefined || discarded) return undefined;
      // Some pages are off limits, e.g. the Web Store.
      return chrome.scripting.executeScript({ target: { tabId: id }, files: ['content.js'] }).catch(() => undefined);
    }),
  );
}
