const ALARM = 'phase-end';
let ticker: ReturnType<typeof setInterval> | undefined;

/** The alarm guarantees the phase ends even if the worker is stopped. */
export async function schedulePhaseEnd(endsAt: number, onTick: () => void): Promise<void> {
  await chrome.alarms.create(ALARM, { when: endsAt });
  // Extension API calls made on each tick also keep the worker awake while a timer runs.
  ticker ??= setInterval(onTick, 1000);
}

export async function cancelSchedule(): Promise<void> {
  await chrome.alarms.clear(ALARM);
  clearInterval(ticker);
  ticker = undefined;
}
