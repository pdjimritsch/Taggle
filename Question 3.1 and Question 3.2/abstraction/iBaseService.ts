/* Environment settings */
import { IEnvironment }
from '../environments/environment';

/** Imported declarations */
import { IErrorLog } from './IErrorLog';

export interface IBaseService extends IErrorLog {
  /** Properties */
  get CacheRequest(): boolean;
  set CacheRequest(value: boolean);
  get CacheTimeout(): number | undefined;
  set CacheTimeout(value: number | undefined);
  get Environment(): IEnvironment;
  get ExpressDelivery(): boolean;
  set ExpressDelivery(value: boolean);
  get KeepAlive(): boolean;
  set KeepAlive(value: boolean);
  get RelativePath(): boolean;
  set RelativePath(value: boolean);
  get Verbose(): boolean;
  set Verbose(value: boolean);
  /** Functions */
  AddError(err: Error | any): void;
  ClearErrors(): void;

}
