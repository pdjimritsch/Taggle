import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueOf, Observable, of } from 'rxjs';


import { IHydroMeter } from '../abstraction/IHydroMeter';
import { IHydroMeterService } from '../abstraction/IHydroMeterService';
import { BaseService } from './base.service';

@Injectable({ providedIn: 'root' }) 
export class HydroMeterService
extends BaseService 
implements IHydroMeterService {

    constructor(private _http: HttpClient) {}

    /** Functions */

    public addReadingAsync(data?: IHydroMeter | null | undefined): Promise<boolean> {
        const url = '/api/metric/add';
        if (data !== undefined && data !== null) { 
            const options = {
                headers: new HttpHeaders({
                    'Content-Type': 'application/json'
                })
            };
            const observation = this._http.post(url, data, options) as Observable<boolean>;
            return firstValueOf(observation);
        }
        return firstValueOf(of(false));
    }

    public getReadingsAsync(serial?: string | null | undefined): Promise<IHydroMeter[]> {
        const url = '/api/metric/list';
        if (serial !== undefined && serial !== null) {
            const options = {
                headers: new HttpHeaders({
                    'Content-Type': 'application/json'
                })
            };
            const params = { data: serial }
            return firstValueOf(this._http.get(url, options, params) as Observable<IHydroMeter[]>);
        }
        return firstValueOf(of([]));
    }

    updateReadingAsync(data?: IHydroMeter | null | undefined): Promise<boolean> {
        const url = '/api/metric/update';
        if (data !== undefined && data !== null) { 
            const options = {
                headers: new HttpHeaders({
                    'Content-Type': 'application/json'
                })
            };
            const observation = this._http.put(url, data, options) as Observable<boolean>;
            return firstValueOf(observation);
        }
        return firstValueOf(of(false));
    }
}

/**
 * @description =>  Service renderer
 * @param expressDelivery = Express delivery indicator
 * @param relativePath => Relative path indicator
 * @param verbose => Verbose logging indicator
 * @returns => Collectible service
 */
export function HydoMeterServiceRenderer(
  expressDelivery: boolean,
  relativePath: boolean,
  verbose: boolean) : HydroMeterService {
  const service = new HydroMeterService();
  service.ExpressDelivery = expressDelivery;
  service.RelativePath = relativePath;
  service.Verbose = verbose;
  return service;
}
