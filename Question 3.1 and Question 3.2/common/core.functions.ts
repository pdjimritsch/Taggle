/**
 * https://www.angulararchitects.io/en/blog/streaming-resources-in-angular-19-2-details-and-semantics/
 * https://expressjs.com/en/resources/middleware/cors.html
 * https://vite.dev/config/server-options.html#server-allowedhosts
 */

/** Imported Node modules */
import { ReadableStream } from 'node:stream/web';

/** Imported Angular modules */
import { HttpParams } from '@angular/common/http';

import { ResourceRef } from '@angular/core';

/** Imported RxJs modules */
import {
  firstValueFrom,
  isObservable,
  Observable
} from 'rxjs';

/** Imported application settings */
import { AppSettings } from '../../app.settings';

/** Imported types */
import {
  HttpMethod,
  IActivatable,
  NetworkResponse,
  Optional,
  ResourceStatus
} from '../types/declarations';

/** Imported declarations */
import { IApiKeyConfig } from '../abstraction/iapi-key-config';
import { IEnvironment } from '../../../environments/environment';

/** Imported models */
import  { FetchRequest } from '../models/fetch-request';
import { NetworkEnquiry } from '../models/network-enquiry';

/** Imported services */
import { AppFunctionService } from '../services/app-function.service';
import { ApiKeyService } from '../services/api-key.service';

import { NetworkService } from '../services/network.service';

/**
 * @description => Get the minimum numeric value
 *    that is absent within the array.
 * @param arr => Provided numeric array or undefined argumemt placeholder.
 * @returns => Absent numeric value from the array.
 */
export function AbsentNumber(arr?: number[] | null | undefined): number {
  if (arr !== undefined && arr !== null) {
    if (arr.length > 0) {
      const sorted = arr.sort((a, b) => a - b);
      const min = Math.min(...sorted);
      const max = Math.max(...sorted);
      if (min === max) return min + 1;
      return min - 1;
    }
  }
  return 0;
}

/**
 * @description => Creates an instance of the generic type
 * @requires @param entry => generic instance
 * @returns => gnerated generic instance
 */
export function Activator<T extends object>(entry: IActivatable<T>): T {
  return entry;
}

/**
 * @description =>
 * @requires  @param body => Any body content type.
 * @param debug
 * @summary => Requires internet connection for NodeJS ReadableStream
 * @returns => Converted body content to the expected type
 */
export function Convert<T>(body: any, debug?: boolean) : T | null {
  let converted: T | null = null;
  if (body === undefined || body === null) return converted;
  try {
    if (typeof body === 'string') {
      if (debug !== undefined && debug !== null && debug === true) {
        console.log(`core.functions.ts (Convert<T>). Line 89: Content:\r\n${body as string}`);
      }
      converted = JSON.parse(body) as T;
    } else if (body as ReadableStream<Uint8Array<ArrayBufferLike>> !== null) {
      if (debug !== undefined && debug !== null && debug === true) {
        console.log(`core.functions.ts (Convert<T>). Line 94: Array Buffer`);
      }
      const stream = body as ReadableStream<Uint8Array<ArrayBufferLike>>;
      const pump = (orator: ReadableStreamDefaultReader<Uint8Array<ArrayBufferLike>>) => {
        if (orator != null) {
          const promise = orator.read();
          if (promise !== null) {
            let content = '';
            promise.then((value) => {
              if (value !== null && value.value !== null) {
                const transformed = GetStringFromUint8Array(value.value);
                if (transformed !== null && transformed.trim().length > 0) {
                  content += transformed.trim();
                }
              }
              if (value !== null && !value.done) {
                pump(orator);
              } else if (value !== null && value.done) {
                if (content !== null && content.trim().length > 0) {
                  if (debug !== undefined && debug !== null && debug === true) {
                    console.log(`core.functions.ts (ConvertAsync<T>). Line 204: Content will be analyzed for extraction.`);
                  }
                  converted = JSON.parse(content.trim()) as T;
                  if (debug !== undefined && debug !== null && debug === true) {
                    console.log(`core.functions.ts (ConvertAsync<T>) Line 208: Content extraction completed.`);
                  }
                }
              }
            });
          }
        }
      };

      if (typeof stream.getReader === 'function') {
        const options = { mode: undefined } as ReadableStreamGetReaderOptions;
        const reader = stream.getReader(options);
        if (reader !== null) {
          if (debug !== undefined && debug !== null && debug === true) {
            console.log(`core.functions.ts (Convert<T>). Line 131: Content extraction will be commenced.`);
          }
          pump(reader as ReadableStreamDefaultReader<Uint8Array<ArrayBufferLike>>); // commencing reading the buffered stream content
        } else /** Treat the content as object */ {
          if (debug !== undefined && debug !== null && debug === true) {
            console.log(`core.functions.ts (Convert<T>). Line 136: ContentType: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
          }
          converted = body as T;
          }
      } else /** Treat the content as object */ {
        if (debug !== undefined && debug !== null && debug === true) {
          console.log(`core.functions.ts (Convert<T>). Line 142: Content Type: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
        }
        converted = body as T;
      }
    } else if (typeof body === 'object') {
      if (debug !== undefined && debug !== null && debug === true) {
        console.log(`core.functions.ts (Convert<T>). Line 148: Content Type: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
      }
      converted = body as T;
    }
  } catch (err: Error | any) {
    converted = null;
    if (err instanceof Error) {
      console.error(err);
    } else if (typeof err === 'string') {
      console.error(err as string);
    } else if (typeof err === 'object') {
      console.error(JSON.stringify(err));
    }
  }
  return converted;
}

/**
 * @description =>
 * @requires @param body => Any body content type.
 * @param debug
 * @description => Requires internet connection for NodeJS ReadableStream
 * @returns => Converted body content to the expected type
 */
export async function ConvertAsync<T>(body: any, debug?: boolean | null): Promise<T | null> {
  return (async () => {
    let converted: T | null = null;
    if (body === undefined || body === null) return converted;
    try {
      if (typeof body === 'string') {
        if (debug !== undefined && debug !== null && debug === true) {
          console.log(`core.functions.ts (ConvertAsync<T>) Line 179: Content:\r\n${body as string}`);
        }
        converted = JSON.parse(body) as T;
      } else if (body as ReadableStream<Uint8Array<ArrayBufferLike>> !== null) {
        if (debug !== undefined && debug !== null && debug === true) {
          console.log(`core.functions.ts (ConvertAsync<T>) Line 184: Array Buffer`);
        }
        let content = '';
        const stream = body as ReadableStream<Uint8Array<ArrayBufferLike>>;
        const pump = (orator: ReadableStreamDefaultReader<Uint8Array<ArrayBufferLike>>) => {
          if (orator != null) {
            const promise = orator.read();
            if (promise !== null) {
              promise.then((value) => {
                if (value !== null && value.value !== null) {
                  const transformed = GetStringFromUint8Array(value.value);
                  if (transformed !== null && transformed.trim().length > 0) {
                    content += transformed.trim();
                  }
                }
                if (value !== null && !value.done) {
                  pump(orator);
                } else if (value !== null && value.done) {
                  if (content !== null && content.trim().length > 0) {
                    if (debug !== undefined && debug !== null && debug === true) {
                      console.log(`core.functions.ts (ConvertAsync<T>). Line 204: Content will be analyzed for extraction.`);
                    }
                    converted = JSON.parse(content.trim()) as T;
                    if (debug !== undefined && debug !== null && debug === true) {
                      console.log(`core.functions.ts (ConvertAsync<T>) Line 208: Content extraction completed.`);
                    }
                  }
                }
              });
            }
          }
        };

        if (typeof stream.getReader === 'function') {
          const reader = stream.getReader();
          if (reader !== null) {
            if (debug !== undefined && debug !== null && debug === true) {
              console.log(`core.functions.ts (ConvertAsync<T>) Line 221: Content extraction will be commenced.`);
            }
            pump(reader as ReadableStreamDefaultReader<Uint8Array<ArrayBufferLike>>); // commencing reading the buffered stream content
          } else /** Treat the content as object */ {
            if (debug !== undefined && debug !== null && debug === true) {
              console.log(`core.functions.ts (ConvertAsync<T>) Line 226: ContentType: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
            }
            converted = body as T;
            }
        } else /** Treat the content as object */ {
          if (debug !== undefined && debug !== null && debug === true) {
            console.log(`core.functions.ts (ConvertAsync<T>) Line 232: Content Type: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
          }
          converted = body as T;
        }
      } else if (typeof body === 'object') {
        if (debug !== undefined && debug !== null && debug === true) {
          console.log(`core.functions.ts (Convert<T>) Line 238: Content Type: ${Array.isArray(body as object) ? 'Array' : 'Object'}`);
        }
        converted = body as T;
      }
    } catch (err: Error | any) {
      converted = null;
      if (err instanceof Error) {
        console.error(err);
      } else if (typeof err === 'string') {
        console.error(err as string);
      } else if (typeof err === 'object') {
        console.error(JSON.stringify(err));
      }
    }
    return converted;
  })();
}

/**
 * @description => Formats the numeric value for presentation.
 * @requires @param value => Numeric value.
 * @param leading => Leading numeric zero digit placeholder.
 * @param decimalplaces => Decimal place requirement
 * @returns => Textual formatted representation for the numeric value.
 */
export function FormatNumber(value: number, leading?: number | undefined, decimalplaces?: number | undefined): string {

  const negative = value < 0;
  const symbol = negative ? '-' : '';

  if (leading !== undefined && decimalplaces === undefined) {
    const content = `${Math.abs(value)}`;
    if (leading > content.length) {
      return symbol + '0'.repeat(leading - content.length) + content;
    }
    return symbol + content;
  } else if (leading === undefined && decimalplaces !== undefined) {
    const content = `${Math.abs(value)}`;
    if (content.includes('.')) {
      const pos = content.indexOf('.');
      const partial = content.substring(pos + 1);
      if (partial.length < decimalplaces) {
        return symbol + content + '0'.repeat(decimalplaces - partial.length);
      }
    }
    return symbol + content;
  } else if (leading !== undefined && decimalplaces !== undefined) {
    let content = `${Math.abs(value)}`;
    if (content.includes('.')) {
      const pos = content.indexOf('.');
      const partial = content.substring(pos);
      if (partial.length < decimalplaces) {
        content = `${content}${'0'.repeat(decimalplaces - partial.length)}`;
      }
      if (pos < leading) {
        content = `${'0'.repeat(leading - pos)}${content}`;
      }
    } else if (content.length < leading) {
      content = '0'.repeat(leading - content.length) + content;
    }
    return symbol + content;
  }
  return `${symbol}${Math.abs(value)}`;
}

/**
 * @description => Converts the buffer source to the corresponding
 *  array buffer
 * @param source => Buffered stream.
 * @returns => Array based content fom the buffered stream.
 */
export function GetArrayBuffer(source?: BufferSource): ArrayBuffer | undefined {
  if (source !== undefined && source !== null) {
    return source as ArrayBuffer;
  }
  return undefined;
}

/**
 * Gets the day of the week
 * @requires @param day => Day number ranging between 0 and 6.
 * @returns => Week day name.
 */
export function getDayName(day: number): string | null {
  let response: string | null = null;
  switch (day) {
    case 0: response = 'Sunday'; break;
    case 1: response = 'Monday'; break;
    case 2: response = 'Tuesday'; break;
    case 3: response = 'Wednesday'; break;
    case 4: response = 'Thursday'; break;
    case 5: response = 'Friday'; break;
    case 6: response = 'Saturday'; break;
  }
  return response;
}

/**
 * @description => Posts the GET HTTP request to the API web service
 * @requires @param timestamp => issued date for the request.
 * @requires @param environment => app based environment
 * @requires @param keyService => API key service
 * @requires @param route => API route path, relative or absolute
 * @requires @param relativePath => relative route indicator for the API path
 * @requires @param express_service => True if using node express, otherwise remote API service
 * @requires @param method  => HTTP method verb (action)
 * @requires @param verbose => enable (true) or disable (false) logging information
 * @param keepalive
 * @param cacheRequest => cache request indicator
 * @param cacheTimeout => cache persistence duration in seconds
*  @param params => request query based parameters
 * @param body => request bodyest indicator
 * @param abort => abort request indicator
 * @returns => generic typed model reference
 */
export async function getFetchResponseAsync<T>(
    timestamp: Date,
    environment: IEnvironment,
    keyService: ApiKeyService | null,
    route: string | null,
    relativePath: boolean,
    express_service: boolean,
    method: string,
    verbose: boolean,
    keepalive?: boolean | undefined,
    cacheRequest?: Optional<boolean>,
    cacheTimeout?: Optional<number>,
    params?: Optional<HttpParams>,
    body?: Optional<string | Uint8Array>,
    abort?: Optional<AbortSignal>
  ): Promise<T | Error | null> {

    return await (async () => {

      let response: T | Error | null = null;

      if (route === null || route.trim().length === 0) return response;

      if (environment == null) {
        environment = {
          production: false,
          api_base_url: express_service
            ? 'http://localhost:4000' : 'http://localhost:5192',
          api_prefix: 'api'
        } as IEnvironment;
      }

      const host = relativePath ?
          AppFunctionService.GetApiHost(express_service, environment) : route;

      const destination = relativePath ?
          AppFunctionService.GetApiEndpoint(express_service, environment, route) : route;

      if (destination.length === 0) {
        return response;
      }

      const enquiry = new NetworkEnquiry();
      enquiry.debug = verbose;
      enquiry.host = host;
      enquiry.destination = destination;
      enquiry.method = method || HttpMethod.GET;
      if (body !== undefined && body !== null) {
        if (typeof body === 'string') {
          enquiry.body = body as string;
        } else if (body instanceof Uint8Array) {
          const parts = [body as Uint8Array] as BlobPart[];
          enquiry.body = new Blob(parts, { type: 'application/json'});
        } else if (body as Blob !== undefined && body as Blob !== null) {
          enquiry.body = body as Blob;
        } else if (body as BufferSource !== undefined && body as BufferSource !== null) {
          enquiry.body = body as BufferSource;
        } else if (body as FormData !== undefined && body as FormData !== null) {
          enquiry.body = body as FormData;
        } else if (body as URLSearchParams !== undefined && body as URLSearchParams !== null) {
          enquiry.body = body as URLSearchParams;
        }
      }
      enquiry.params = params;

      const key_configuration: IApiKeyConfig | null = keyService?.getConfiguration() || null;

      const http_headers: [string, string | string[] | number][] = [];
      http_headers.push(['Accept', 'application/json']);
      http_headers.push(['Access-Control-Allow-Methods', `${HttpMethod.DELETE},${HttpMethod.GET},${HttpMethod.HEAD},${HttpMethod.OPTIONS},${HttpMethod.PATCH},${HttpMethod.POST},${HttpMethod.PUT}`]);
      http_headers.push(['Access-Control-Allow-Origin', '*']);
      http_headers.push(['Access-Control-Request-Method', `${HttpMethod.GET}`]);
      http_headers.push(['Content-Type', 'application/json']);

      if (cacheRequest !== undefined && cacheRequest !== null) {
        if (cacheTimeout !== undefined && cacheTimeout !== null && cacheTimeout > 0) {
          http_headers.push(['Cache-Control', cacheRequest ? `max-age=${cacheTimeout}, public` : 'no-cache, no-store, public'])
        } else {
          http_headers.push(['Cache-Control', 'max-age=no-cache, no-store, public']);
        }
      } else {
        http_headers.push(['Cache-Control', 'max-age=no-cache, no-store, public']);
      }

      if (key_configuration !== null) {
        http_headers.push([key_configuration.name, key_configuration.value]);
      }

      http_headers.push(['timestamp', RequestDate(timestamp)]);

      /**
       * Content Security Policies: https://content-security-policy.com/
       */
      http_headers.push(['child-src', 'self']);
      http_headers.push(['default-src', 'self']);
      http_headers.push(['form-action', 'self']);
      http_headers.push(['worker-src', 'none']);
      http_headers.push(['sandbox', 'allow-forms allow-scripts']);
      http_headers.push(['X-Content-Type-Options', 'nosniff']);
      http_headers.push(['X-Frame-Options', 'deny']);

      enquiry.headers = http_headers;

      enquiry.cors =
        AppSettings.cors as RequestMode  || 'no-cors' as RequestMode;

      const options: RequestInit = new FetchRequest(enquiry, enquiry.headers);

      if (cacheRequest !== undefined &&
        cacheRequest !== null && cacheRequest) {
        options.cache = 'default';
      } else {
        options.cache = AppSettings.cache as RequestCache || 'no-cache';
      }

      options.method = method ?? HttpMethod.GET;
      options.keepalive = keepalive;
      options.mode = enquiry.cors as RequestMode;
      options.priority =
        (enquiry.priority ?? AppSettings.priority as RequestPriority)
        ?? 'auto' as RequestPriority;
      options.referrer = enquiry.referrer ?? 'about:client';
      options.referrerPolicy = enquiry.referrerPolicy ?? AppSettings.referrerPolicy as ReferrerPolicy;

      if (abort !== undefined && abort !== null) {
        options.signal = abort;
      }

      try {

        const record = await NetworkService.FetchOrPostAsync(enquiry, options);

        if (record[0] !== null && record[0].ok) {
          if (verbose) {
            console.log('core.functions.ts (getFetchResponseAsync<T>): Line 477. OK response received');
          }
          const body = await record[0].json();
          response = Convert<T>(body, verbose)
            || new Error('Body translation to expected response had incurred an issue.');
        } else if (record[0] !== null && !record[0].ok && record[1] === null) {
          if (verbose) {
            console.log('core.functions.ts (getFetchResponseAsync<T>): Line 484. Error response received');
          }
          response = new Error(`core.functions.ts (getFetchResponseAsync<T>): Line 486. HttpStatus: ${record[0].status}. Error: ${record[0].statusText}`);
        } else if (record[1] !== null) {
          if (verbose) {
            console.log('core.functions.ts (getFetchResponseAsync<T>): Line 489. Error response received');
          }
          response = record[1];
        } else {
          if (verbose) {
            console.log('core.functions.ts (getFetchResponseAsync<T>): Line 494. Error response received');
          }
          response = new Error('core.functions.ts (getFetchResponseAsync<T>). HttpStatus: 496. Encountered network server processing incident');
        }

      } catch (err: Error | any) {
        if (err !== undefined && err !== null) {
          if (err instanceof TypeError) {
            console.error(err);
          } else if (err instanceof Error) {
            console.error(err);
          } else if (typeof err === 'string') {
            console.error(new Error((err as string).trim()));
          }
        }
        response = err;
      }

      return response;

    })();
}

/**
 * @description => Gets the month name from the representative
 *    month value.
 * @requires @param month => Month reference number
 * @returns => Month name
 */
export function getMonthName(month: number): string | null {
  let response: string | null = null;
  switch (month) {
    case 0: response = 'January'; break;
    case 1: response = 'February'; break;
    case 2: response = 'March'; break;
    case 3: response = 'April'; break;
    case 4: response = 'May'; break;
    case 5: response = 'June'; break;
    case 6: response = 'July'; break;
    case 7: response = 'August'; break;
    case 8: response = 'September'; break;
    case 9: response = 'October'; break;
    case 10: response = 'November'; break;
    case 11: response = 'December'; break;
  }
  return response;
}

/**
 *
 * @param pr
 * @returns
 */
export function getPromiseResponse<T>(pr?: Promise<T> | undefined | null ) : T | Error | null {
  let response : T | Error | null = null;
  if (pr !== undefined && pr != null) {
    queueMicrotask(() => {
      pr.then(v => { response = v; })
        .catch((err) => {
          if (err instanceof Error) {
            response = err as Error;
          } else if (typeof err === 'string') {
            response = new Error(err as string);
          } else if (typeof err === 'number') {
            response = new Error(`errorno: ${err as number}`);
          }
        });
    });
  }
  return response;
}

/**
 * @description => Converts an numeric array into an textual content.
 * @param arr => Numeric array.
 * @returns => Textual representation for the numeric array.
 */
export function GetStringFromUint8Array(arr?: Uint8Array<ArrayBufferLike> | null) : string {
  if (arr !== undefined && arr !== null && arr.buffer !== null && arr.length > 0) {
    return Buffer.from(arr.buffer).toString()
  }
  return '';
}

/**
 * Checks whether the provided content is empty.
 * @param x
 * @returns
 */
export function IsEmptyString(x: Optional<string>): boolean {
  if (x === undefined || x === null) return true;
  x = x.trim();
  return x.length === 0;
}

/**
 *
 * @param declaration => Interface declaration.
 * @returns
 */
export function IsEmptyInterface(declaration?: any | undefined | null) : boolean {
  if (declaration !== undefined || declaration !== null) {
    if (Object.keys(declaration).length === 0) {
      return true;
    }
    return (Object.values(declaration).length == 0);
  }
  return true;
}

/**
 *
 * @param uval
 * @param vval
 * @returns
 */
export function IsEntryEqual<U, V>(uval: Optional<U>, vval: Optional<V>): boolean {
  if (uval !== undefined && uval !== null) {
    if (vval !== undefined && vval !== null) {
      return uval === (vval as U);
    }
  }
  return false;
}

/**
 * @description => Checks whether the provided entry is NULL or undefined
 * @param x
 * @returns => True if NULL or undefined, otherwise False.
 */
export function IsOptional<T>(x: T) : boolean {
  return x === undefined || x === null;
}

/**
 * @description => Evaluates whether the provided content is
 *    identical to the reversed content
 * @param content => Text
 * @returns => Palindrome indicator for the provided content.
 */
export function IsPalindrome(content?: string | any[] | null | undefined): boolean {
  if (content !== undefined && content !== null) {
    if (Array.isArray(content) === true) {
      const arr = content as any[];
      const len = arr.length;
      if (len > 0) {
        const rev = arr.toReversed();
        for (let pos = 0; pos < len; ++pos) {
          const x = arr.at(pos);
          const y = rev.at(pos);
          if (Object.is(x, y) === false) {
            return false;
          }
        }
      }
    } else if (typeof content === 'string') {
      const arrReverse = (content as string).split('').reverse();
      const reversed = arrReverse.join('');
      return content === reversed;
    } else if (typeof content === 'number' || typeof content === 'bigint') {
      const arrReverse = (content as number).toString().split('').reverse();
      const reversed = arrReverse.join('');
      return content === reversed;
    }
  }
  return true;
}

/**
 *
 * @param uarr
 * @param varr
 * @returns
 */
export function IsSequenceEqual<U, V>(
  uarr: Optional<U[]>, varr: Optional<V[]>) : boolean {
  if (!IsOptional(uarr) && !IsOptional(varr)) {
    if ((uarr?.length ?? 0) === (varr?.length ?? 0)) {
      if ((uarr?.length ?? 0) === 0) return true;
      if ((uarr !== undefined) && (uarr !== null) &&
        (varr !== undefined) && (varr !== null)) {
        const seq = uarr.every((u:U, index: number) => IsEntryEqual<U, V>(u, varr[index]));
        return (seq !== undefined && seq);
      }
    }
  }
  return false;
}

/**
 * @description => Gets the current date, time and GMT.
 * @returns => Current date in a textual format.
 */
export function RequestDate(dt: Date): string {
  const weekDay = getDayName(dt.getDay());
  const dayNumber = dt.getDate();
  const caption = (dayNumber / 10 === 0) ? `0${dayNumber}` : `${dayNumber}`
  const month = getMonthName(dt.getMonth());
  const year = FormatNumber(dt.getFullYear(), 4);
  const hours = FormatNumber(dt.getHours(), 2);
  const minutes = FormatNumber(dt.getMinutes(), 2);
  const seconds = FormatNumber(dt.getSeconds(), 2);
  const millisconds = FormatNumber(dt.getMilliseconds(), 3);
  const tz = dt.getTimezoneOffset();
  const timezone = (tz < 0) ? `GMT +${Math.abs(tz / 60)}` : `GMT -${Math.abs(tz / 60)}`
  return `${weekDay} ${caption} ${month} ${year} ${hours}:${minutes}:${seconds}.${millisconds} GMT ${timezone}`;
}


/**
 * @description => Gets the current date, time and GMT.
 * @returns => Current date in a textual format.
 */
export function ServerDate(): string {
  const dt = new Date();
  const weekDay = getDayName(dt.getDay());
  const dayNumber = dt.getDate();
  const caption = (dayNumber / 10 === 0) ? `0${dayNumber}` : `${dayNumber}`
  const month = getMonthName(dt.getMonth());
  const year = FormatNumber(dt.getFullYear(), 4);
  const hours = FormatNumber(dt.getHours(), 2);
  const minutes = FormatNumber(dt.getMinutes(), 2);
  const seconds = FormatNumber(dt.getSeconds(), 2);
  const millisconds = FormatNumber(dt.getMilliseconds(), 3);
  const tz = dt.getTimezoneOffset();
  const timezone = (tz < 0) ? `GMT +${Math.abs(tz / 60)}` : `GMT -${Math.abs(tz / 60)}`
  return `${weekDay} ${caption} ${month} ${year} ${hours}:${minutes}:${seconds}.${millisconds} GMT ${timezone}`;
}

/**
 * @description => Provides an idle interval.
 * @param milliseconds => Idle interval.
 * @return => Empty promise reference.
 */
export function Sleep(milliseconds: number, message?: string | undefined): Promise<void> {
  if (milliseconds > 0) {
    return new Promise<void>(resolve => {
      const handler = setTimeout(() => {
        clearTimeout(handler);
        handler.close();
        if (handler.hasRef()) {
          handler.unref();
        }
      }, milliseconds);
      if (message !== undefined && message !== null) {
        console.warn(message.trim());
      }
      resolve();
    });
  }
  return Promise.resolve();
}

/**
 *
 * @param content => Text based content
 * @param characters => One or more characters to remove from the
 *    left-most position of the text based content until the characters
 *    within the character sequence do not appear at the next available "trimmed"
 *    content character sequence
 * @returs => Left trimmed based character based content
 */
export function TrimLeft(content?: Optional<string>, characters?: Optional<string[]>): Optional<string> {
  if (content !== undefined && content !== null) {
    if (characters !== undefined &&
      characters !== null && characters.length > 0) {
      let pos = 0;
      const len = content.length;
      for (; pos < len; ++pos) {
        const character = content.charAt(pos);
        if (characters.includes(character, 0)) {
          continue;
        }
        break;
      }
      if (pos < len) {
        return content.substring(pos);
      }
      return '';
    }
  }
  return content;
}

/**
 *
 * @param content => Text based content
 * @param characters => One or more characters to remove from the
 *    left-most position of the text based content until the characters
 *    within the character sequence do not appear at the next available "trimmed"
 *    content character sequence
 * @returs => Left trimmed based character based content
 */
export function TrimRight(content?: Optional<string>, characters?: Optional<string[]>): Optional<string> {
  if (content !== undefined && content !== null) {
    if (characters !== undefined &&
      characters !== null && characters.length > 0) {
      const len = content.length;
      let pos = len - 1;
      for (; pos >= 0; --pos) {
        const character = content.charAt(pos);
        if (characters.includes(character, 0)) {
          continue;
        }
        break;
      }
      if (pos > 0) {
        return content.substring(0, pos);
      }
      return '';
    }
  }
  return content;
}

/**
 * @description => Provides an delay interval prior to
 *  the delivery of the promise.
 * @param entry => Action based service.
 * @returns => Action based service.
 */
export async function WaitFor<T>(entry: Promise<T> | Observable<T>, timeout?: number | undefined /** measured in milliseconds */): Promise<T> {

  if (isObservable(entry)) {
    entry = firstValueFrom(entry);
  }

  const action =
    Zone.current.scheduleMacroTask(
      `WAITFOR-${timeout === undefined ? Math.random() : timeout}`,
      () => { console.log('scheduled delay function in progress.') },
      undefined,
      undefined,
      undefined);

  return entry.then((p: T) => {
    action.invoke();
    return p;
  });

}

/**
 * @experimental
 * @description =>
 * @requires @param reference  =>
 * @requires @param milliseconds =>
 * @requires @param retries =>
 * @returns =>
 */
export function WaitForReference<T>(reference: ResourceRef<T> | undefined, milliseconds: number, retries: number) : NetworkResponse<T> {
  let response: NetworkResponse<T> = [null, null];
  if (milliseconds <= 0) milliseconds = 1000;
  if (retries <= 0) retries = 3;
  if ((reference !== undefined) && (reference !== null) &&
    ((reference.status() === 'loading' as ResourceStatus) ||
    (reference.status() === 'reloading' as ResourceStatus))) {
    let attempts = 0;
    do {
      if (reference.status() === 'resolved' as ResourceStatus) break;
      if (reference.status() === 'local' as ResourceStatus) break;
      if (reference.status() === 'idle' as ResourceStatus) break;
      if (reference.status() === 'error' as ResourceStatus) break;
      const handler = setTimeout(() => {
        clearTimeout(handler);
        if (handler.hasRef()) handler.unref();
        handler.close();
      }, milliseconds);
    } while (++attempts <= retries);
    if (reference.status() === 'resolved' as ResourceStatus) {
      if (reference.hasValue()) {
        response = [reference.value(), null];
      }
    } else if (reference.status() === 'local' as ResourceStatus) {
      if (reference.hasValue()) {
        response = [reference.value(), null];
      }
    } else if (reference.status() === 'idle' as ResourceStatus) {
      if (reference.hasValue()) {
        response = [reference.value(), null];
      }
    } else if (reference.status() === 'error' as ResourceStatus) {
      const violation = reference.error();
      if (violation instanceof Error) {
        response = [null, violation as Error];
      } else if (typeof violation === 'string') {
        response = [null, new Error(violation as string)];
      }
    }
  }
  return response;
}
