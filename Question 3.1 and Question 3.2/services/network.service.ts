/**
 * https://www.geeksforgeeks.org/node-js-http2-connect-method/
 * https://auth0.com/blog/complete-guide-to-angular-user-authentication/
 * https://stackoverflow.com/questions/28355079/how-do-node-js-streams-work
 * https://medium.com/@vedanshdwivedi0/streams-in-nodejs-6e84f566b411
 *
 * https://www.kelsercorp.com/blog/it-outsourcing-msa (MSA and SOW)
 * MSA => Master Services Agreement
 * SOW => Statement of Work
 */
import '@angular/compiler';

/** Imported Angular modules */
import {
  inject,
  Injectable,
  InjectionToken,
} from '@angular/core';

/** Imported declarations */
import { INetworkEnquiry }
from '../abstraction/INetworkEnquiry';

import { IWebTokenMessage } from '../abstraction/IWebTokenMessage';

/** Imported models */
import { TimeSpan } from '../models/time-span';

/** Imported services */
import { ApiKeyService } from './ApiKeyService';

/** Imported types */
import {
  HttpMethod,
  NetworkRecord,
  TimeInterval
} from '../types/declarations';

/**
 * @description =>
 *    Boilerplate for the REST API network request submission.
 */
@Injectable({ providedIn: 'platform'}) export class NetworkService {

  /** Static Functions */

  /**
   * @description =>
   * @param enquiry => Network enquiry or update request
   * @param options => Affiliated fetch or post options
   * @returns => Generic network response.
   */
  public static async FetchOrPostAsync(enquiry: INetworkEnquiry | null, options?: RequestInit | undefined): Promise<NetworkRecord> {

    return await (async () => {

      let record: NetworkRecord = [ null, null ];
      let disapproved = false;

      if (enquiry === null) {
        record = [null, new Error('Network Service. Line 61. A URL based enquiry parameter was not provided')];
        disapproved = true;
      }

      if (!disapproved && (enquiry !== null) && (enquiry.destination === null))
      {
        record = [null, new Error('Network Service. Line 67. A URL based enquiry destination parameter was not provided')];
        disapproved = true;
      }

      let destination = '';

      if (!disapproved && (enquiry !== null)) {
        if (enquiry.destination as string !== null) {
          destination = enquiry.destination as string;
        } else if (enquiry.destination as URL !== null) {
          destination = (enquiry.destination as URL).pathname;
        }
      }

      if (enquiry !== null) {
        if ((enquiry?.debug ?? false) === true) {
          console.log(`Network Service Line 83. Fetching from destination: ${(enquiry.destination as string).trim()}`);
        }
      }

      if (!disapproved && (enquiry !== null)) {
        if (options !== undefined && options !== null) {
          if (options.body === undefined || options.body === null) {
            if (enquiry.method !== undefined && enquiry.method !== null) {
              if ((enquiry.method === HttpMethod.POST) ||
                (enquiry.method === HttpMethod.PUT)) {
                const arg_body = NetworkService.getEnquiryBody(enquiry);
                options.body = arg_body;
              } else if (enquiry.method === HttpMethod.GET) {
                const arg_params = NetworkService.getEnquiryParams(enquiry);
                if (arg_params !== undefined && arg_params !== null) {
                  if (arg_params instanceof URLSearchParams) {
                    const route = NetworkService.getRoute(destination, arg_params);
                    if (route !== undefined && route !== null) {
                      destination = route;
                    }
                  } else if (typeof arg_params === 'string') {
                    const route = NetworkService.getRoute(destination, arg_params);
                    if (route !== undefined && route !== null) {
                      destination = route;
                    }
                  } else {
                    options.body = arg_params;
                  }
                }
              }
            }
          }

          if (options.cache === undefined || options.cache === null) {
            options.cache = enquiry.cache;
          }

          if (options.headers === undefined || options.headers === null) {
            options.headers = NetworkService.GetEnquiryHeaders(enquiry);
          }

          options.credentials = 'omit';
          if ((options.headers as HeadersInit !== undefined) &&
            (options.headers as HeadersInit !== null)) {
            let token: Uint8Array | null = null;
            if (!NetworkService.HasAuthorization(options.headers)) {
              const authorize = localStorage.getItem('Authorization_Token');
              if (authorize !== null && authorize.length > 0) {
                (options.headers as [string, string][]).push(['Authorization', `Bearer ${token}`]);
                options.credentials = 'include';
                token = (new TextEncoder()).encode(authorize);
              } else if (enquiry.username !== undefined &&
                enquiry.username !== null &&
                enquiry.password !== undefined &&
                enquiry.password !== null) {
                options.credentials = 'include';
                const service = inject<ApiKeyService>(
                  new InjectionToken('NetworkService_ApiKeyService_Injection',
                    { providedIn: 'root',
                      factory: () => new ApiKeyService()
                    }
                  )
                );
                const configuration = service.getConfiguration();
                token = new TextEncoder().encode(configuration.value);
              }
            }
            if (token !== null && token.length > 0) {
              (options.headers as [string, string][]).push(['Authorization', `Bearer ${token}`]);
              const signature = NetworkService.GenerateWebToken(
                token,
                enquiry.username,
                enquiry.password,
                'd' as TimeInterval,
                TimeSpan.FromDays(1),
                8
              );
              if (signature !== undefined && signature !== null) {
                if (signature.length > 0) {
                  (options.headers as [string, string][]).push(['X-XSRF-TOKEN', signature]);
                }
              }
            }
          }
          if (options.integrity === undefined || options.integrity === null) {
            options.integrity = enquiry.integrity;
          }
          if (options.keepalive === undefined || options.keepalive === null) {
            options.keepalive = enquiry.keepalive;
          }
          if (options.method === undefined || options.method === null) {
            options.method = NetworkService.GetHttpMethod(enquiry);
          }
          if (options.mode === undefined || options.mode === null) {
            /** CORS */
            options.mode = NetworkService.GetRequestMode(enquiry);
          }
          if (options.priority === undefined || options.priority === null) {
            options.priority = enquiry.priority;
          }
          if (options.redirect === undefined || options.redirect === null) {
            options.redirect = enquiry.redirect;
          }
          if (options.referrer === undefined || options.referrer === null) {
            options.referrer = enquiry.referrer;
          }
          if (options.referrerPolicy === undefined || options.referrerPolicy === null) {
            options.referrerPolicy = enquiry.referrerPolicy;
          }
          if (options.signal === undefined || options.signal === null) {
            options.signal = enquiry.signal;
          }
        }
      }

      let ack: Response | null = null;

      try {

        if (!disapproved) {
          ack = await globalThis.fetch(destination, options);
        }

        if (!disapproved && enquiry !== null) {
          if (enquiry.debug !== undefined && enquiry.debug !== null && enquiry.debug === true) {
            if (ack === null) {
              console.log(`Network Service Line 209. No Fetch API response as received.`);
            } else {
              console.log(`Network Service Line 211. Fetch API response was received. HttpStatusCode: ${ack.status}, ResponseType: ${ack.type}`);
            }
          }
        }

      } catch (err: Error | any) {

        /** global.fetch service requires an internet connection for any local web api acquisition */
        if (enquiry !== undefined && enquiry !== null) {
          if (err instanceof TypeError && (enquiry !== null)) {
            if (enquiry.debug !== undefined && enquiry.debug !== null && enquiry.debug) {
              console.log(`Network Service Line 222. Error: ${(err as TypeError).message}.\r\nStack Trace:${(err as TypeError).cause || (err as TypeError).originalStack || ''}`);
            }
          } else if ((err instanceof Error) && (enquiry !== null)) {
            if (enquiry.debug !== undefined && enquiry.debug !== null && enquiry.debug) {
              console.log(`Network Service Line 226. Error: ${(err as Error).message}.\r\nStack Trace:${(err as Error).cause || (err as TypeError).originalStack || ''}`);
            }
          } else if (typeof err === 'string') {
            if (enquiry.debug !== undefined && enquiry.debug !== null && enquiry.debug) {
              console.log(`Network Service Line 230. Error: ${(err as string).trim()}.`);
            }
          }
        }

        record = [null, err];
        disapproved = true;
      }

      if (!disapproved && (ack !== null) && ack.ok) {
        record = [ack, null];
      } else if (!disapproved && !(ack?.ok ?? false)) {
        record = [null, new Error(ack?.statusText ?? 'Unexpected error has occurred')];
      }

      return record;
    })();
  }

  /**
   * @description => Creates JWT token with the specific credentials
   */
  public static GenerateWebToken(
    token: Uint8Array,
    userIdentity?: string | undefined | null,
    secret?: string | undefined | null,
    interval?: TimeInterval,
    expires?: TimeSpan,
    minimum_length?: number | undefined | null): string | null {
    let response: string | null = null;
    if (userIdentity !== undefined &&
      userIdentity !== null && (userIdentity.length >= (minimum_length ?? 8))) {
      if (secret !== undefined && secret !== null && (secret.length >= (minimum_length ?? 8))) {
        const message: IWebTokenMessage = {
          expires: expires,
          interval: interval,
          secret: secret,
          token: token,
          userIdentity: userIdentity
        };
        const destination = '../webworkers/token.provider.worker';
        const option: WorkerOptions = {
          type: 'classic'
        };
        const worker = new Worker(new URL(destination, import.meta.url), option);
        worker.postMessage(JSON.stringify(message));
        worker.onmessage = (evt: MessageEvent) : void => {
          if (evt !== null) {
            response = evt.data as string | null;
          }
        };
        worker.onerror = (evt: ErrorEvent) : void => {
          if (evt !== null) {
            const err = new Error(`network.service. Line 283. error: line => ${evt.lineno} column => ${evt.colno}\r\nmessage: ${evt.message}`);
            console.error(err);
          }
        };
        worker.onmessageerror = (evt: MessageEvent) : void => {
          if (evt !== null) {
            const err = new Error(`network.service. Line 289. data: ${JSON.stringify(evt.data as IWebTokenMessage)}.\r\nsource: ${JSON.stringify(evt.source ?? {})}.\r\norigin: ${evt.origin}.\r\nports: ${JSON.stringify(evt.ports)}`);
            console.error(err)
          }
        };
      }
    }
    return response;
  }

  /**
   *
   * @param pathname
   * @param base
   * @returns
   */
  public static getDestination(pathname: string | URL, base?: string | URL): string {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null))) {
        if (URL.canParse(pathname as string)) {
          const locator = new URL(pathname);
          return locator.href;
        }
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.href;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.href;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.href;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.href;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.href;
      }
    }

    return '';
  }

  /**
   * @description
   *  => Extrapolates the request body from the network-based enquiry.
   * @param enquiry => Network enquiry or update request
   */
  public static getEnquiryBody(enquiry: INetworkEnquiry) : BodyInit | undefined | null {
    let body : BodyInit | undefined | null = null;
    if (enquiry.body !== undefined && enquiry.body !== null) {
      const string_validator =
        (value: string | ReadableStream<any> | Blob | ArrayBufferView<ArrayBufferLike> | ArrayBuffer | FormData | URLSearchParams | Document)
          : value is string => !!((value as string).trim().length > 0);
      const blob_validator =
        (value: string | ReadableStream<any> | Blob | ArrayBufferView<ArrayBufferLike> | ArrayBuffer | FormData | URLSearchParams | Document)
          : value is Blob => !!(value as Blob);
      const form_data_validator =
        (value: string | ReadableStream<any> | Blob | ArrayBufferView<ArrayBufferLike> | ArrayBuffer | FormData | URLSearchParams | Document)
          : value is FormData => !!(value as FormData);
        const url_search_validator =
        (value: string | ReadableStream<any> | Blob | ArrayBufferView<ArrayBufferLike> | ArrayBuffer | FormData | URLSearchParams | Document)
          : value is URLSearchParams => !!(value as URLSearchParams);
      const validated =
        string_validator(enquiry.body) ||
        blob_validator(enquiry.body) ||
        form_data_validator(enquiry.body) ||
        url_search_validator(enquiry.body);

      if (validated) {
        body = enquiry.body as string | Blob | FormData | URLSearchParams;
      }
    }
    return body;
  }

  /**
   * @description
   *  => Extrapolates the request body from the network-based enquiry.
   * @param enquiry => Network enquiry or update request
   */
  public static getEnquiryParams(enquiry: INetworkEnquiry) : BodyInit | undefined | null {
    let body : BodyInit | undefined | null = null;
    if (enquiry !== undefined && enquiry !== null) {
      if (enquiry.params !== undefined && enquiry.params !== null) {
        if (enquiry.params.keys().length > 0) {
          const parameters = new URLSearchParams();
          enquiry.params.keys().forEach((key: any) => {
            enquiry.params?.getAll(key)?.forEach((value: any) => {
              parameters.append(key, value);
            });
          });
          if (parameters.size > 0) {
            body = parameters;
          }
        }
      }
    }
    return body;
  }

  /**
   *
   * @param pathname
   * @param base
   * @returns
   */
  public static getHost(pathname: string | URL, base?: string | URL): string {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return locator.host;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.host;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.host;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.host;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.host;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.host;
      }
    }

    return '';
  }

  /**
   *
   * @param pathname
   * @param base
   * @returns
   */
  public static getHostname(pathname: string | URL, base?: string | URL): string {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return locator.hostname;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.hostname;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.hostname;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.hostname;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.hostname;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.hostname;
      }
    }

    return '';
  }

  /**
   *
   * @param path
   * @param base
   * @returns
   */
  public static getPort(pathname: string | URL, base?: string | URL): number {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return parseInt(locator.port.trim(), 0xA);
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return parseInt(locator.port.trim(), 0xA);
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return parseInt(locator.port.trim(), 0xA);
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return parseInt(pathname.port.trim(), 0xA);
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return parseInt(locator.port.trim(), 0xA);
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return parseInt(locator.port.trim(), 0xA);
      }
    }

    return -1;
  }

  /**
   *
   * @param pathname
   * @param base
   */
  public static getProtocol(pathname: string | URL, base?: string | URL): string {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return locator.protocol;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.protocol;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.protocol;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.protocol;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.protocol;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.protocol;
      }
    }

    return '';
  }

  /**
   *
   * @param pathname
   * @param base
   * @returns
   */
  public static getQueryString(pathname: string | URL, base?: string | URL): string {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return locator.search;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.search;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.search;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.search;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.search;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.search;
      }
    }

    return '';
  }

  /**
   * @description
   *  => Appends the @param params to the @param destination URL.
   * @param destination => Website URL
   * @param params => Customer provided search criteria
   */
  public static getRoute(
    destination?: string | undefined | null,
    params?: string | URLSearchParams | undefined | null): string | undefined | null {
    if (destination !== undefined && destination !== null) {
      if (params === undefined || params === null) {
        return destination;
      } else if (params !== undefined && params !== null && typeof params === 'string') {
        return `${destination}/?${encodeURI((params as string).trim())}`;
      } else if (params !== undefined && params !== null && params instanceof URLSearchParams) {
        return `${destination}/?${encodeURI((params as URLSearchParams).toString().trim())}`;
      }
    }
    return null;
  }

  /**
   *
   * @param path
   * @param base
   * @returns
   */
  public static getUrl(pathname: string | URL, base?: string | URL): string | null {

    if ((pathname !== null) && (typeof pathname === 'string') &&
      ((base === undefined) || (base === null)) && URL.canParse(pathname as string)) {
        const locator = new URL(pathname as string);
        return locator.href;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (typeof base === 'string') &&
      URL.canParse(pathname as string, base as string)) {
      const locator = new URL(pathname as string, base as string);
      return locator.href;
    } else if ((pathname !== null) && (typeof pathname === 'string') &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname as string, (base as URL).href)) {
        const locator = new URL(pathname as string, base as URL);
        return locator.href;
      }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      ((base === undefined) || (base === null))) {
      return pathname.href;
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (typeof base === 'string')) {
        if (URL.canParse(pathname.pathname, base as string)) {
          const locator = new URL(pathname.pathname, base as string);
          return locator.href;
        }
    } else if ((pathname !== null) && (pathname instanceof URL) &&
      (base !== undefined) && (base !== null) && (base instanceof URL)) {
      if (URL.canParse(pathname.pathname, base.href)) {
        const locator = new URL(pathname.pathname, base.href);
        return locator.href;
      }
    }

    return null;
  }


  /**
   * @description => Extracts the enquiry headers
   * @param enquiry => network enquiry
   * @returns => Network headers
   */
  private static GetEnquiryHeaders(enquiry?: INetworkEnquiry) : HeadersInit | undefined {
    let response: HeadersInit | undefined = undefined;
    if (enquiry !== undefined && enquiry !== null) {
      if (enquiry.headers !== undefined && enquiry.headers !== null) {
        if (enquiry.headers as [string, string][] !== null) {
          response = enquiry.headers as [string, string][];
        } else if (enquiry.headers as Record<string, string> !== null) {
          response = enquiry.headers as Record<string, string>;
        } else if (enquiry.headers as [string, string[]][] !== null) {
          const container: [string, string][] = [];
          for (const header of enquiry.headers as [string, string[]][]) {
            let value = '';
            for (const v of header[1]) {
              value += v;
            }
            container.push([header[0], value]);
          }
          response = container;
        }
      }
    }
    return response;
  }

  /**
   * @description => Acquires the network enquiry HTTP method type.
   * @param enquiry => network enquiry
   */
  private static GetHttpMethod(enquiry?: INetworkEnquiry): string | undefined {
    let response : string | undefined = undefined;
    if (enquiry !== undefined && enquiry !== null) {
      if (enquiry.method !== undefined && enquiry.method !== null) {
        if (enquiry.method as string !== null) {
          response = enquiry.method as string;
        } else if (enquiry.method as HttpMethod) {
          response = (enquiry.method as HttpMethod) as string;
        }
      }
    }
    return response;
  }

  /**
   * @description => Gets the cross origin request mode
   * @param enquiry => network enquiry
   * @returns => Cross origin request mode
   */
  private static GetRequestMode(enquiry?: INetworkEnquiry): RequestMode | undefined {
    let response: RequestMode | undefined = undefined;
    if (enquiry !== undefined && enquiry !== null) {
      response = enquiry.cors;
    }
    return response;
  }

  /**
   * @description => Verifies the inclusion of the Authorization header.
   * @param headers
   * @returns
   */
  private static HasAuthorization(headers: HeadersInit | undefined): boolean {
    if (headers !== undefined && headers !== null) {
      const keys = (headers as Headers).keys;
      if (keys !== null && typeof keys === 'object') {
        const sequence = keys as [string, string][];
        if (sequence !== undefined && sequence !== null) {
          if (sequence.length > 0) {
            for (const value of sequence) {
              if (value[0] !== null && value[0] === 'Authorization') {
                return true;
              }
            }
          }
        }
      }
    }
    return false;
  }
}
