import { IEnvironment } from './environment';
export const pilot_environment : IEnvironment = {
  development: false,
  pilot: true,
  production: false,
  staging: false,
  uat: false,
  express_base_url: 'https://localhost:4100',
  api_base_url: 'https://localhost:5192',
  api_prefix: 'api',
  secure: true,
}
