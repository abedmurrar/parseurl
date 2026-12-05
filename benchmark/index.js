'use strict'

// The fork against parseurl 1.3.3 on the same requests: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('parseurl-1.3.3')

const urls = {
  // 1.3.3's benchmarks: a path, a path and query, and a full URL
  path: '/foo/bar',
  'path and query': '/foo/bar?user=tj&pet=fluffy',
  'full URL': 'http://localhost/foo/bar?user=tj&pet=fluffy',
  // a space: the fast path hands it to url.parse()
  'path with a space': '/foo/bar baz?user=tj'
}

async function main() {
  // the same results first
  for (const url of Object.values(urls)) {
    if (JSON.stringify(fork({ url })) !== JSON.stringify(reference({ url }))) {
      throw new Error('different results for ' + JSON.stringify(url))
    }
  }

  const rows = []
  for (const [name, url] of Object.entries(urls)) {
    for (const cached of [false, true]) {
      const label = name + (cached ? ', cached' : '')
      // one request object per run when cached: the second call returns
      // what the first cached on it
      const refReq = { url }
      const forkReq = { url }
      const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
      bench.add('1.3.3', () => reference(cached ? refReq : { url }))
      bench.add('fork', () => fork(cached ? forkReq : { url }))
      await bench.run()
      const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
      rows.push('| ' + label + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
    }
  }
  const table = ['| Request URL | 1.3.3 (ops/s) | fork (ops/s) | fork / 1.3.3 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
