import { IEnvironment } from './environment';
export const development_environment : IEnvironment = {
  development: true,
  pilot: false,
  production: false,
  staging: false,
  uat: false,
  express_base_url: 'http://localhost:4000',
  api_base_url: 'http://localhost:5192',
  api_prefix: 'api',
  secure: false,
}
