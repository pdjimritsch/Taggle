import { IEnvironment } from './environment';
export const production_environment : IEnvironment = {
  development: false,
  pilot: false,
  production: true,
  staging: false,
  uat: false,
  express_base_url: 'https://localhost:4000',
  api_base_url: 'https://localhost:5192',
  api_prefix: 'api',
  secure: true,
}
