/**
 * Local full-stack run: point the app at the NestJS reference API
 * (see api/ — `npm run seed && npm run start:dev`).
 * Build/serve with: ng serve --configuration local-api
 */
export const environment = {
  production: false,
  useMockApi: false,
  apiBase: 'http://localhost:3000/api',
};
