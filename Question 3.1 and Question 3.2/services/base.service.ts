import { Injectable } from '@angular/core';

/* Environment settings */
import { IEnvironment } from '../environments/environment';

/** Imported declarations */
import { IBaseService } from '../abstraction/iBaseService';

/** Imported Models */
import { CACHING_ENABLED } from '../models/cache-token';

/* Imported services */
import { AppFunctionService } from './app-function.service';

@Injectable({ providedIn: 'root' })
export class BaseService implements IBaseService {

    /** Build environment */
    protected readonly _environment: IEnvironment;

    /* IErrorLog Members */
    protected _violations: (Error | string)[] | null = null;

    /* Members */
    private _cacheRequest: boolean;
    private _cacheTimeout: number | undefined;
    private _expressDelivery: boolean;
    private _keepalive: boolean;
    private _relativePath: boolean;
    private _verbose: boolean;

    /**
     * @description => Initializes internal members
     * @param expressDelivery => local service indicator
     */
    constructor() {
      this._cacheRequest = CACHING_ENABLED.defaultValue();
      this._cacheTimeout = this._cacheRequest ? 10 : undefined;
      this._environment = AppFunctionService.GetEnvironment();
      this._expressDelivery = true;
      this._keepalive = false;
      this._relativePath = false;
      this._verbose = true;
      this._violations = [];
    }

    /** Properties */

    /**
     * @description => Gets or sets the ability to cache the
     * generated response for the specific request type.
     */
    public get CacheRequest(): boolean {
      return this._cacheRequest;
    }
    public set CacheRequest(value: boolean) {
      this._cacheRequest = value;
    }

    /**
     * @description => Gets or sets the retention interval
     * for caching the specific request and associated response
     */
    public get CacheTimeout(): number | undefined {
      return this._cacheTimeout;
    }
    public set CacheTimeout(value: number | undefined) {
      this._cacheTimeout = value;
    }

    /**
     * @description => Gets the current app executing environment.
     */
    public get Environment(): IEnvironment {
      return this._environment;
    }

    /**
   * @returns =>  captured processing errors
   */
    public get Errors() : (Error | string)[] | null {
      return this._violations;
    }

    /**
     * @description => Gets or sets whether to use the
     * Node based Express API service.
     */
    public get ExpressDelivery(): boolean {
      return this._expressDelivery;
    }
    public set ExpressDelivery(value: boolean) {
      this._expressDelivery = value;
    }

    /**
     * @description => Gets or sets the keepalive indicator
     */
    public get KeepAlive(): boolean {
      return this._keepalive;
    }
    public set KeepAlive(value: boolean) {
      this._keepalive = value;
    }

    /**
     * @description -> Gets or sets whether the route has
     * been partially declared.
     */
    public get RelativePath(): boolean {
     return this._relativePath;
    }
    public set RelativePath(value: boolean) {
      this._relativePath = value;
    }

    /**
     * Gets or sets the logging verbosity.
     */
    public get Verbose(): boolean {
      return this._verbose;
    }
    public set Verbose(value: boolean) {
      this._verbose = value;
    }

    /** Functions */

    /**
     * Adds the encountered runtime violation into the
     * error registry.
     * @param err => Runtime processing violation
     */
    public AddError(err: Error | string | null): void {
      if (err !== null && err instanceof Error) {
        this._violations?.push(err as Error);
      } else if (err !== null && typeof err === 'string') {
        this._violations?.push(new Error(err as string));
      }
    }

    /**
     * Clears the error registry.
     */
    public ClearErrors(): void {
      this._violations = [];
    }

}
