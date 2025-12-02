/** Imported models */
import { TimeSpan } from '../models/time-span';

/** Imported types */
import { TimeInterval } from '../types/declarations'

export interface IWebTokenMessage {
  expires?: TimeSpan | undefined | null;
  interval?: TimeInterval | undefined | null;
  secret?: string | undefined | null;
  token?: Uint8Array | undefined | null;
  userIdentity?: string | undefined | null;
}
