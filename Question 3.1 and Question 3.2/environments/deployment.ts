import { IEnvironment } from './environment';

import { development_environment }
from './environment.development.module';

import { staging_environment }
from './environment.staging.module';

import { pilot_environment }
from './environment.pilot.module';

import { production_environment }
from './environment.production.module';

import { uat_environment }
from './environment.uat.module';

export const deployment = {
    development: true,
    pilot: false,
    production: false,
    staging: false,
    uat: false,
};

export function getEnvironment(distributor: typeof deployment) : IEnvironment {
  if (distributor.development) {
    return development_environment;
  }
  if (distributor.uat) {
    return uat_environment;
  }
  if (distributor.staging) {
    return staging_environment;
  }
  if (distributor.pilot) {
    return pilot_environment;
  }
  return production_environment;
}
