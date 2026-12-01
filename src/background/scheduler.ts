const ALARM = 'phase-end';
/** Margin so a tick never lands just before the second changes. */
const AFTER_CHANGE_MS = 20;
let ticker: ReturnType<typeof setTimeout> | undefined;

/**
 * Ticks right after each second of the countdown changes. A plain interval starts at any
 * moment and leaves the toolbar icon almost a second behind the other countdowns.
 */
function tickEverySecond(endsAt: number, onTick: () => void): void {
  clearTimeout(ticker);
  const untilChange = (endsAt - Date.now()) % 1000;
  ticker = setTimeout(
    () => {
      tickEverySecond(endsAt, onTick);
      onTick();
    },
    (untilChange > 0 ? untilChange : 1000) + AFTER_CHANGE_MS,
  );
}

/** The alarm guarantees the phase ends even if the worker is stopped. */
export async function schedulePhaseEnd(endsAt: number, onTick: () => void): Promise<void> {
  await chrome.alarms.create(ALARM, { when: endsAt });
  // Extension API calls made on each tick also keep the worker awake while a timer runs.
  tickEverySecond(endsAt, onTick);
}

export async function cancelSchedule(): Promise<void> {
  await chrome.alarms.clear(ALARM);
  clearTimeout(ticker);
  ticker = undefined;
}
