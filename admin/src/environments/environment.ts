/**
 * Default (deployed) environment: the app runs entirely on the in-memory mock
 * API so it works statically on GitHub Pages with zero backend.
 */
export const environment = {
  production: true,
  /** When false, HttpClient talks to the real NestJS reference API instead. */
  useMockApi: true,
  apiBase: 'api',
};
