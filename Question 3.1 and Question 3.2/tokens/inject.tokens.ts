/**
 * Imported Angular modules
 */
import { InjectionToken } from '@angular/core';

/**
 * Imported declarations
 */
import {
  IActivatable,
  ProviderScope
} from '../types/declarations';

/** Exported injectable tokens */

/**
 *
 * @param service
 * @param description
 * @param scope
 * @returns
 */
export function AnyInjectableToken<T extends object>(
  service: IActivatable<T>,
  description: string,
  scope?: ProviderScope<T>): InjectionToken<T> {
  return new InjectionToken<T>(description, {
    providedIn: scope,
    factory: () => service
  });
}
