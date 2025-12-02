import { IEnvironment } from './environment';
export const staging_environment : IEnvironment = {
  development: false,
  pilot: false,
  production: false,
  staging: true,
  uat: false,
  express_base_url: 'http://localhost:4100',
  api_base_url: 'http://localhost:5192',
  api_prefix: 'api',
  secure: false,
}
