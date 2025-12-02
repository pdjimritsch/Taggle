/** Imported Node module */
import { AddressInfo } from 'node:net';

/** Imported Angular module */
import { HttpParams } from '@angular/common/http';

/** Imported types */
import { HttpMethod, Optional } from '../types/declarations';

export interface INetworkEnquiry {
  /**
   * Members
   */
  readonly address: AddressInfo | null;
  body?: Optional<Document | XMLHttpRequestBodyInit | BodyInit>;
  cache?: RequestCache | undefined;
  cors?: RequestMode | undefined;
  destination: string | URL | null;
  debug?: Optional<boolean>;
  headers?: [string, string | string[] | number][] | Record<string, string> | null;
  host: string | URL | null;
  integrity?: string | undefined;
  keepalive?: boolean | undefined;
  method?: string | HttpMethod | null | undefined;
  params?: Optional<HttpParams>;
  priority?: RequestPriority | undefined;
  redirect?: RequestRedirect | undefined;
  referrer?: string | undefined;
  referrerPolicy?: ReferrerPolicy | undefined;
  signal?: AbortSignal | undefined;
  username?: string | undefined;
  password?: string | undefined;
  /** Functions */
  getHeader(name: string | null): string| string[] | number | null;
}
