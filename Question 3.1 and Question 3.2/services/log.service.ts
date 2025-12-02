import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' }) export class LogService {

  /** Functions */

  public LogDebug(message: any, ...params: any[]) : void {
    if (message !== undefined && message !== null) {
      if (params === undefined || params === null) {
        console.debug(message);
      } else if (params.length > 0) {
        console.debug(message, params);
      } else {
        console.debug(message);
      }
    }
  }

  /**
   * @description => Logs the intercepted error
   * @param err
   */
  public LogError(err: any, ...params: any[]) : void {
    if (err !== undefined && err !== null) {
      if (params === undefined || params === null) {
        console.error(err);
      } else if (params.length > 0) {
        console.error(err, params);
      } else {
        console.error(err);
      }
    }
  }

  /**
   * @description => Logs the intercepted message
   * @param message
   */
  public LogInfo(message: any, ...params: any[]) : void {
    if (message !== undefined && message !== null) {
      if (params === undefined || params === null) {
        console.log(message);
      } else if (params.length > 0) {
        console.log(message, params);
      } else {
        console.log(message);
      }
    }
  }

  /**
   * @description => Logs the intercepted warning
   * @param message
   */
  public LogWarning(message: any, ...params: any[]) : void {
    if (message !== undefined && message !== null) {
      if (params === undefined || params === null) {
        console.warn(message);
      } else if (params.length > 0) {
        console.warn(message, params);
      } else {
        console.warn(message);
      }
    }
  }

}
