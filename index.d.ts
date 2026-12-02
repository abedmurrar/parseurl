// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/parseurl 1.3 (DefinitelyTyped, MIT), so
// code typed against @types/parseurl compiles unchanged.

import type { IncomingMessage } from 'node:http'
import type { Url } from 'node:url'

export = parseurl

/**
 * Parse `req.url`, with memoization: the parsed URL is cached on the
 * request and returned again while `req.url` is unchanged. Returns
 * `undefined` when `req.url` is `undefined`.
 */
declare function parseurl(req: IncomingMessage): Url | undefined

declare namespace parseurl {
  /**
   * Parse `req.originalUrl`, with memoization, falling back to
   * `parseurl(req)` when it is not a string.
   */
  function original(req: IncomingMessage): Url | undefined
}
