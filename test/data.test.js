// Run with: npm test
// Fails if a job or college is missing something a page needs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { jobs } from '../src/data/jobs.js'
import { colleges, money } from '../src/data/colleges.js'
import { calendar, practice } from '../src/data/start.js'
import { parse } from '../src/route.js'

test('every job has the same complete set of fields', () => {
  const fields = Object.keys(jobs[0]).sort()
  for (const job of jobs) {
    assert.deepEqual(Object.keys(job).sort(), fields, job.id)
    assert.equal(job.route.length, 5, `${job.id} needs 5 stops`)
  }
  assert.equal(new Set(jobs.map((j) => j.id)).size, jobs.length)
})

test('every college has a known type and full details', () => {
  for (const c of colleges) {
    assert.ok(['cuny4', 'cuny2', 'private'].includes(c.type), c.name)
    for (const [key, value] of Object.entries(c)) assert.ok(value, `${c.name}: ${key}`)
  }
})

test('every link is https', () => {
  const links = [
    ...jobs.flatMap((j) => [...j.story.sources, ...j.payDetail.sources].map((s) => s[1])),
    ...colleges.map((c) => c.url),
    ...[...money, ...calendar, ...practice].map((row) => row.at(-1)),
  ]
  for (const link of links) assert.match(link, /^https:\/\//)
})

test('unknown addresses go home', () => {
  assert.deepEqual(parse('#/jobs/appsec'), { page: 'job', id: 'appsec' })
  assert.deepEqual(parse('#/colleges'), { page: 'colleges' })
  assert.deepEqual(parse('#/start'), { page: 'start' })
  for (const bad of ['', '#', '#/', '#/jobs/', '#/jobs/nope', '#/jobs/toString', '#/x']) {
    assert.deepEqual(parse(bad), { page: 'home' }, bad)
  }
})
