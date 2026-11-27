let queue: Promise<unknown> = Promise.resolve();

/** Every read-modify-write goes through one queue so a phase never completes twice. */
export function serial<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task);
  queue = result.catch((error) => console.error(error));
  return result;
}
