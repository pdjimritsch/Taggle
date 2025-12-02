/// <reference lib="webworker" />

/**
 * https://www.google.com/search?q=angular+web+worker+postmessae&rlz=1C1FKPE_en-GBAU985AU985&oq=angular+web+worker+postmessae&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIJCAEQIRgKGKABMgkIAhAhGAoYoAEyBwgDECEYnwUyBwgEECEYnwUyBwgFECEYnwUyBwgGECEYnwUyBwgHECEYnwUyBwgIECEYnwUyBwgJECEYnwXSAQo1MzkyMmowajE1qAIIsAIB8QVBUQLs9hG2aw&sourceid=chrome&ie=UTF-8
 */

/** Imported declarations */
import { IWebTokenMessage }
from '../abstraction/iweb-token-message';

/** Imported models */
import { TimeSpan } from '../models/time-span';

/** Imported JSON Token provider */
import * as jose from 'jose';

addEventListener('message', (evt: MessageEvent) => {
  let req: IWebTokenMessage | null = null;
  try {
    if (typeof evt.data === 'string') {
      req = JSON.parse((evt.data as string).trim()) as IWebTokenMessage;
    } else {
      const validator = (value: IWebTokenMessage): value is IWebTokenMessage => !!value?.userIdentity;
      const validated = validator(evt.data as IWebTokenMessage);
      if (validated) {
        req = evt.data as IWebTokenMessage;
      } else {
        req = null;
      }
    }
  } catch (err: Error | any) {
    if (err instanceof TypeError) {
      console.error(err);
    } else if (err instanceof Error) {
      console.error(err);
    } else if (typeof err === 'string') {
      console.error(new Error((err as string).trim()));
    }
    req = null;
  }
  let response = '';
  if (req !== undefined && req !== null) {
    const expires = req.expires;
    const interval = req.interval;
    const token = req.token;
    const alg = 'RSA512';
    if ((expires !== undefined && expires !== null) &&
      (interval !== undefined && interval !== null) &&
      (token !== undefined && token !== null)) {
      const promise = new jose.SignJWT()
        .setProtectedHeader({alg})
        .setIssuedAt(new Date())
        .setExpirationTime(TimeSpan.GetIntervalExpiry(expires, interval))
        .sign(token);
      if (promise !== null) {
        promise
          .then(value => { response = value; })
          .finally(() => {
            self.postMessage(response);
          });
      }
    }
  } else {
    self.postMessage(response);
  }
});

