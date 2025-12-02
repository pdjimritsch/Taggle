import { Injectable } from '@angular/core';


/** Imported Functions */
import { IsOptional } from '../common/core.functions';

/** Hosting Environment  */
import { deployment, getEnvironment } from '../../../environments/deployment';
import { IEnvironment } from '../../../environments/environment';

/* Imported declarations */
import { Nullable, Optional } from '../types/declarations';

@Injectable({ providedIn: 'root' }) export class AppFunctionService {

    /**
    * Formats the date as a string
    * @param specific_date
    * @returns => Text representation for the date value
    */
    public static FormatDate(specific_date: Optional<Date>): Nullable<string> {
      if (specific_date === undefined || specific_date === null) {
        return '';
      }
      const year: number = specific_date.getFullYear();
      const month: number = specific_date.getMonth() + 1;
      const day: number = specific_date.getDate();
      const hours: number = specific_date.getHours();
      const minutes: number = specific_date.getMinutes();
      const seconds: number = specific_date.getSeconds();
      const milliseconds: number = specific_date.getMilliseconds();
      let formatted_date = '';
      if (month > 9 && day > 9) {
        formatted_date = `${year}-${month}-${day}`;
      } else if (month < 10 && day < 10) {
        formatted_date = `${year}-0${month}-0${day}`;
      } else if (month < 10 && day > 9) {
        formatted_date = `${year}-0${month}-${day}`;
      } else if (month > 9 && day < 10) {
        formatted_date = `${year}-${month}-0${day}`;
      }
      if (hours < 10 && minutes < 10) {
        formatted_date = `${formatted_date} 0${hours}:0${minutes}`;
      } else if (hours > 9 && minutes > 9) {
        formatted_date = `${formatted_date} ${hours}:${minutes}`;
      } else if (hours < 10 && minutes > 9) {
        formatted_date = `${formatted_date} 0${hours}:${minutes}`;
      } else if (hours > 9 && minutes < 10) {
        formatted_date = `${formatted_date} ${hours}:0${minutes}`;
      }
      if (seconds > 9 && milliseconds > 9) {
        formatted_date = `${formatted_date}:${seconds}.${milliseconds}`;
      } else if (seconds < 10 && milliseconds < 10) {
        formatted_date = `${formatted_date}:0${seconds}.0${milliseconds}`;
      } else if (seconds < 10 && milliseconds > 9) {
        formatted_date = `${formatted_date}:0${seconds}.${milliseconds}`;
      } else if (seconds > 9 && milliseconds < 10) {
        formatted_date = `${formatted_date}:${seconds}.0${milliseconds}`;
      }
      return formatted_date;
   }

   /**
    *
    * @param environment => application based environment
    * @param path => partial Web API 2 url
    */
   public static GetApiEndpoint(express_service: boolean, environment: Optional<IEnvironment>, path: Optional<string>): string {

      let endpoint = '';

      if (IsOptional(environment) || IsOptional(path)) {
        return endpoint;
      }

      if (express_service) {
        if (IsOptional(environment?.express_base_url ?? null) || IsOptional(environment?.api_prefix ?? null)) {
          return endpoint;
        }
      } else {
        if (IsOptional(environment?.api_base_url ?? null) || IsOptional(environment?.api_prefix ?? null)) {
          return endpoint;
        }
      }

      const api_url = AppFunctionService.GetApiHost(express_service, environment);

      path = (path === undefined || path == null) ? '' : path.trim();

      if (api_url.length === 0 || path.length === 0) {
        return endpoint;
      }

      const api_prefix = environment?.api_prefix ?? '';

      if (( api_prefix === null || api_prefix === '') && (api_url.length > 0) && (path.length > 0)) {
        if (!api_url.endsWith('/') && !path.startsWith('/')) {
          endpoint = `${api_url.trim()}/${path.trim()}`;
        } else if (!api_url.endsWith('/') && path.startsWith('/')) {
          endpoint = `${api_url.trim()}${path.trim()}`;
        } else if (api_url.endsWith('/') && !path.startsWith('/')) {
          endpoint = `${api_url.trim()}${path.trim()}`;
        } else if (api_url.endsWith('/') && path.startsWith('/')) {
          endpoint = `${api_url.trim()}${path.substring(1).trim()}`;
        }
      } else if (api_prefix !== null && api_prefix.length > 0 &&  api_url.length > 0 && path.length > 0) {
        if (!api_prefix.startsWith('/') && !api_prefix.endsWith('/')) {
          if (!api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}/${api_prefix}/${path.trim()}`;
          } else if (!api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}/${api_prefix}${path.trim()}`;
          } else if (api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}/${path.trim()}`;
          } else if (api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path}`;
          }
        } else if (!api_prefix.startsWith('/') && api_prefix.endsWith('/')) {
          if (!api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}/${api_prefix}${path.trim()}`;
          } else if (!api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}/${api_prefix}${path.substring(1).trim()}`;
          } else if (api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path.trim()}`;
          } else if (api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path.substring(1).trim()}`;
          }
        } else if (api_prefix.startsWith('/') && !api_prefix.endsWith('/')) {
          if (!api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}/${path.trim()}`;
          } else if (!api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path.trim()}`;
          } else if (api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix.substring(1).trim()}/${path.trim()}`;
          } else if (api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix.substring(1).trim()}${path.substring(1).trim()}`;
          }
        } else if (api_prefix.startsWith('/') && api_prefix.endsWith('/')) {
          if (!api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path.trim()}`;
          } else if (!api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix}${path.substring(1).trim()}`;
          } else if (api_url.endsWith('/') && !path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix.substring(1).trim()}${path.trim()}`;
          } else if (api_url.endsWith('/') && path.startsWith('/')) {
            endpoint = `${api_url.trim()}${api_prefix.substring(1).trim()}${path.substring(1).trim()}`;
          }
        }
      }

      return endpoint;
   }

   /**
    * @description => Gets the host server url path.
    * @param express_service => Node service indicator
    * @param environment => Hosting environment
    * @returns
    */
   public static GetApiHost(express_service: boolean, environment?: IEnvironment | null): string {
    if (environment === undefined || environment === null) {
      return '';
    }
    if (express_service) {
      return environment?.express_base_url.trim() || '';
    }
    return environment?.api_base_url.trim() ?? '';
   }

    /**
     * Gets the base site url
     * @returns => Base site url.
     */
    public static GetBaseUrl() : string | any {
      const elements = globalThis.document.getElementsByTagName('base');
      if (elements === null || elements.length === 0) {
        return null;
      }
      const element = elements[0];
      if (element === null) return null;
      return element.href;
    }

    /**
     * Gets the current deployment environment
     * @returns
     */
    public static GetEnvironment(): IEnvironment {
      return getEnvironment(deployment);
    }

    /**
     *
     * @param content
     * @returns
     */
    public static GetLength(content: Optional<any>): number {
      if (content === undefined || content === null) {
        return 0;
      }
      if ((content !== undefined && content !== null) && (typeof content === 'string')) {
        return (content as string).length;
      } else if ((content !== undefined && content !== null) && (typeof content === 'number')) {
        // get the number of digits including the decimal point (if any)
        return (content as number).toString().length;
      } else if ((content !== undefined && content !== null) && (content instanceof Date)) {
        const specific_date: Nullable<string> = AppFunctionService.FormatDate(content as Date | null);
        return specific_date?.length ?? 0;
      } else if ((content !== undefined && content !== null) &&
          Array.isArray(content) && (typeof (content as any[])[0] === 'string')) {
          const length: number = (content as string[]).length;
          let size = 0;
          for (let index = 0; index < length; ++index) {
            const value: string = (content as string[])[index];
            if (value !== null) size += value.length;
          }
          return size;
      } else if ((content !== undefined && content !== null) &&
        Array.isArray(content) && ((content as any[])[0] instanceof Date)) {
        const length: number = (content as Date[]).length;
        let size = 0;
        for (let index = 0; index < length; ++index) {
          const value: Date = (content as Date[])[index];
          if (value !== null) size += AppFunctionService.FormatDate(value)?.length ?? 0;
        }
        return size;
      } else if ((content !== undefined && content !== null) &&
        Array.isArray(content) && (typeof (content as any[])[0] === 'number')) {
        const length: number = (content as number[]).length;
        let size = 0;
        for (let index = 0; index < length; ++index) {
          const value: number = (content as number[])[index];
          if (value !== null) size += value.toString().length;
        }
        return size;
      }
      return 0;
    }

    /**
     *
     * @param err => encountered violation
     */
    public static LogError(err: Optional<any>): void {
      if (err !== undefined && err !== null) {
        if (err instanceof Error) {
          const violation = err as Error;
          const syntax = violation.name;
          const message = violation.message;
          const stack_trace = violation.stack;
          console.error(`Syntax error: ${syntax}`);
          console.error(`Error: ${message}`);
          console.error(`Stack Trace: ${stack_trace}`);
        }
      } else if (err.hasOwnProperty('error') && (err.error instanceof Error)) {
        const violation = err.error as Error;
        const syntax = violation.name;
        const message = violation.message;
        const stack_trace = violation.stack;
        console.error(`Syntax error: ${syntax}`);
        console.error(`Error: ${message}`);
        console.error(`Stack Trace: ${stack_trace}`);
    } else if (typeof err === 'string') {
        console.error(`Error: ${(err as string).trim()}`);
      } else if (typeof err === 'object') {
        console.error(`Error: ${err.toString()}`);
      }
    }
}
