import { IEnvironment } from './environment';
export const uat_environment : IEnvironment = {
  development: false,
  pilot: false,
  production: false,
  staging: false,
  uat: true,
  express_base_url: 'http://localhost:4000',
  api_base_url: 'http://localhost:5192',
  api_prefix: 'api',
  secure: false,
}
