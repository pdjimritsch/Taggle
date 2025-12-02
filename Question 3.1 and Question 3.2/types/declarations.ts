/**
 * https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods
 */

import { ResourceLoaderParams, Type } from '@angular/core';

import {
  HttpContext,
  HttpEvent,
  HttpHeaders,
  HttpParams
} from '@angular/common/http';

import { IAnyQueryString } from '../abstraction/iany-query-string';

export type IActivatable<T extends object> = T;

/* Exported Types */

export type AnyArray = [any] | string[] | [string, any][] | null;
export type AnyArrayType<T> = T[] | T;
export type AnyCallback<T, A> = (args?: A | ResourceLoaderParams<A> | undefined) => Promise<NetworkResponse<T>>;
export type AnyElement = HTMLElement | null;
export type AnyGenericElement<T extends HTMLElement> = T | null;
export type AnyKeyValue = [string, any];
export type AnyKeyValues = AnyKeyValue[] | null;
export type AnyNumber = number | null;
export type AnyObject = any | null;
export type AnyQueryStrings = IAnyQueryString[] | null;
export type AnyString = string | null;
export type AnyStrings = string[] | null;
export type AnyTuple<U, V> = Record<keyof U, V>;
export type AnyNullableTuple<U, V> = AnyTuple<U, V> | null;
export type AnyOptionalTuple<U, V> = AnyNullableTuple<U, V> | undefined;
export type AnyParameters<T> = Partial<T> | undefined;
export type AnyValue = any | null;
export type AnyValues = AnyValue[] | null;
export type NetworkRecord = [Response | null, Error | null];
export type NetworkResponse<T> = [T | null, Error | null];
export type Nullable<T> = T | null;
export type Optional<T> = Nullable<T> | undefined;
export type RemoveChar<T extends string, Acc> = T extends `${infer Char}${infer Content}` ? RemoveChar<Content, Char | Acc> : Acc;
export type StringKeyValue = [string, string[] | string];
export type Strings = string[];
export type UndeclaredElement<T extends HTMLElement> = T | null;
export type Values = any[];

export type ControlAppearance = 'elevated' | 'outlined' | 'none';

export type CorsHeaderKey = "header";

export type CorsResponseValue =
  AnyArrayType<string> |
  AnyArrayType<number> |
  AnyArrayType<boolean> |
  AnyArrayType<symbol>;

export type CorsHeaders =
  HttpHeaders | Record<CorsHeaderKey, CorsResponseValue>;

export type CorsParameterKey = "param";

export type EnquiryResponse<T> = T | HttpEvent<T>;

export type CorsParameters =
  HttpParams | Record<CorsParameterKey, CorsResponseValue>;

export type IsType<T, V> = V extends T ? true : false;

export type ProviderScope<T> = Type<T> | 'root' | 'platform' | 'any' | null | undefined;

export type ResourceStatus = 'idle' | 'error' | 'loading' | 'reloading' | 'resolved' | 'local';

export type CamelCaseToSnakeCase<T extends string>
  = T extends `${infer U}${infer V}` ? `${U extends Capitalize<U> ? "_" : ""}${Lowercase<U>}${CamelCaseToSnakeCase<V>}` : T;

export type SnakeCaseToCamelCase<T extends string>
  = T extends `${infer U}${infer V}` ? `${U}${Capitalize<SnakeCaseToCamelCase<V>>}`: T;

export type TimeInterval = 'y' | 'mnth' | 'w' | 'd' | 'h' | 'm' | 's';

/** Exported interfaces */

export interface AnyPosition<U, V> { position: U, value: V };

export interface ListenerEvents<T> {
  /* Function declarations */
  on<K extends keyof T>(key: K, arg: Listener<T[K]>): any;
  dispatch<K extends keyof T>(key: K, arg: T[K]): any;
}

export interface HttpRequestHeader {
  header?: [string, string | string[]];
}

export interface HttpRequestParameter {
  parameter: [string, string | number | boolean | (string | number | boolean)[]];
}

export interface HttpTransferCache {
  includeHeaders?: string[];
}

export interface HttpRequestOption {
  body?: any | null,
  headers?: HttpHeaders | any;
  observe?: 'body' |'events' | 'response';
  context?: HttpContext;
  params?: HttpParams | HttpRequestParameter[];
  reportProgress?: boolean;
  responseType?: 'blob' | 'arraybuffer' | 'text' | 'json';
  withCredentals?: boolean;
  transferCache?:  HttpTransferCache | boolean;
}

/** Exported event declarations */

export type Listener<T> = (arg: T) => any;

export type DefaultEventTypeMap = [never];

export type ListenerKey<K, T> = T extends DefaultEventTypeMap ? string | symbol : K | keyof T;

export type WriteableOptionalType<T> = { -readonly [P in keyof T]-?: T[P] };

export type WriteableType<T> = { -readonly [P in keyof T]: T[P] };

/** Exported references */

export type SocketConnectionReadyState = "opening" | "open" | "readOnly" | "writeOnly" | "closed";

export class HttpMethod {
  public static readonly CONNECT = 'CONNECT';
  public static readonly DELETE = 'DELETE;'
  public static readonly GET = 'GET';
  public static readonly HEAD = 'HEAD';
  public static readonly OPTIONS = 'OPTIONS';
  public static readonly PATCH = 'PATCH';
  public static readonly POST = 'POST';
  public static readonly PUT = 'PUT';
  public static readonly TRACE = 'TRACE';
}
