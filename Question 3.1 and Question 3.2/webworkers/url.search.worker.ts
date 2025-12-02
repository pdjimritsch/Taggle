/// <reference lib="webworker" />

/** Imported Node modules */
import { URLSearchParams } from 'node:url'

/** Imported Functions */
import { GetArrayBuffer } from '../common/core.functions';

/** Imported declarations */
import { INetworkEnquiry }
from '../abstraction/inetwork.enquiry';

  /**
   * @description
   *  => Optionally assigns the network enquiry body to
   *     the request options.
   * @param evt
   *  => Message based event encompassing network based enquiry.
   */
addEventListener('message', (evt: MessageEvent) => {
  let response: BodyInit | null | undefined = undefined;
  let req: INetworkEnquiry | null = null;
  try {
    if (typeof evt.data === 'string') {
      req = JSON.parse((evt.data as string).trim()) as INetworkEnquiry;
    } else {
      const validator = (value: INetworkEnquiry): value is INetworkEnquiry => !!value?.method;
      const validated = validator(evt.data as INetworkEnquiry);
      if (validated) {
        req = evt.data as INetworkEnquiry;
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

  if (req !== undefined && req !== null) {
    if (req.body !== undefined && req.body !== null) {
      if (req.body as BodyInit !== null) {
        response = req.body as BodyInit;
      } else if (req.body as string !== null) {
        response = req.body as string;
      } else if (req.body as Blob !== null) {
        response = req.body as Blob;
      } else if (req.body as FormData !== null) {
        response = req.body as FormData;
      } else if (req.body as URLSearchParams !== null) {
        response = req.body as URLSearchParams;
      } else if (req.body as BufferSource !== null) {
        response = GetArrayBuffer(req.body as BufferSource);
      }
    }
    if (req.params !== undefined && req.params !== null) {
      const keys = req.params.keys();
      if (keys.length > 0) {
        const parameters = new URLSearchParams();
        for (const key of keys) {
          const value = req.params.get(key);
          if (value !== null) {
            parameters.append(key, value);
          }
        }
        response = parameters;
      }
    }
  }
  self.postMessage(response);
});
