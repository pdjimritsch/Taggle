import { Injectable } from '@angular/core';
import { IApiKeyConfig } from '../abstraction/iapi-key-config';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' })
export class ApiKeyService extends BaseService {

    /* Functions */

    public getConfiguration(): IApiKeyConfig {
      return {
        name: 'X-XSRF-TOKEN',
        value: 'DF215646-06E1-43AC-9758-362C1A3E9AE3',
      } as IApiKeyConfig;
    }
}

/**
 *
 * @param expressDelivery
 * @returns => instantiated Api key service
 */
export function ApiKeyServiceRenderer(expressDelivery: boolean): ApiKeyService {
  const service = new ApiKeyService();
  service.ExpressDelivery = expressDelivery;
  return service;
}
