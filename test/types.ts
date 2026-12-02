// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other, and the implementation
// is assignable to its public type.
import type { IncomingMessage } from 'node:http'
import type { Url } from 'node:url'
import parseurl = require('..')
import implementation = require('../src/index')
import type { Parseurl } from '../src/index'

const declared: Parseurl = parseurl
const implemented: typeof parseurl = null as unknown as Parseurl
const checked: Parseurl = implementation
void [declared, implemented, checked]

// what @types/parseurl users write
declare const req: IncomingMessage
const parsed: Url | undefined = parseurl(req)
const original: Url | undefined = parseurl.original(req)
const pathname: string | null | undefined = parseurl(req)?.pathname
void [parsed, original, pathname]

// @ts-expect-error a request, not a string
parseurl('/foo')
// @ts-expect-error the request is required
parseurl()
// @ts-expect-error the request is required
parseurl.original()
// @ts-expect-error it may return undefined
const notUndefined: Url = parseurl(req)
void notUndefined
