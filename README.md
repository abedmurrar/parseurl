# parseurl

[![CI][ci-image]][ci-url]

Parse a URL with memoization.

## This fork

This is [abedmurrar/parseurl](https://github.com/abedmurrar/parseurl),
a fork of [pillarjs/parseurl](https://github.com/pillarjs/parseurl) used
by [abedmurrar/express](https://github.com/abedmurrar/express). It behaves
exactly as parseurl 1.3.3 does (a differential test runs random scripts of
`parseurl()` and `parseurl.original()` calls on logged request objects, with
`url` and `originalUrl` changed and the cached results replaced, and
compares every result, error and operation on the request), and differs
only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only), with
    a hand-written `index.d.ts` in the shape of `@types/parseurl`
  * Node.js 22 or newer
  * tests on `node:test`, with 100% coverage, and a benchmark against 1.3.3

It is not published to npm: abedmurrar/express vendors it.

## Install

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```sh
$ npm install parseurl
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
const parseurl = require('parseurl')
```

### parseurl(req)

Parse the URL of the given request object (looks at the `req.url` property)
and return the result. The result is the same as `url.parse` in Node.js core.
Calling this function multiple times on the same `req` where `req.url` does
not change will return a cached parsed object, rather than parsing again.

### parseurl.original(req)

Parse the original URL of the given request object and return the result.
This works by trying to parse `req.originalUrl` if it is a string, otherwise
parses `req.url`. The result is the same as `url.parse` in Node.js core.
Calling this function multiple times on the same `req` where `req.originalUrl`
does not change will return a cached parsed object, rather than parsing again.

## Testing

```sh
$ npm test
$ npm run lint
$ npm run typecheck
```

## Benchmark

`npm run bench` compares this fork with parseurl 1.3.3 on the same request
URLs, parsed and cached (tinybench). CI runs it on every pull request and
writes the table to the job summary.

## License

  [MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/parseurl/actions/workflows/ci.yml/badge.svg?branch=1.x
[ci-url]: https://github.com/abedmurrar/parseurl/actions/workflows/ci.yml
