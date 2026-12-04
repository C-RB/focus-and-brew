import type { es } from './es.ts';

/** Every text of the app. Spanish is the reference; a missing or extra text in another language does not compile. */
export type Messages = typeof es;
