import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const satellites = JSON.parse(
  readFileSync(new URL('../src/data/satellites.generated.json', import.meta.url), 'utf8'),
)

const REQUIRED_FIELDS = ['name', 'noradId', 'launchDate', 'operator', 'agency', 'orbitType', 'purpose', 'group']
const ALLOWED_ORBITS = new Set(['LEO', 'MEO', 'GEO'])
const ALLOWED_GROUPS = new Set(['geo', 'gps-ops', 'intelsat', 'oneweb', 'starlink'])

test('satellites snapshot is non-empty and has no duplicate NORAD IDs', () => {
  assert.ok(Array.isArray(satellites) && satellites.length > 0, 'satellites.generated.json must be a non-empty array')
  const seen = new Set()
  for (const sat of satellites) {
    assert.ok(!seen.has(sat.noradId), `duplicate noradId: ${sat.noradId}`)
    seen.add(sat.noradId)
  }
})

test('every satellite entry has required non-empty fields and valid orbit/group', () => {
  for (const sat of satellites) {
    for (const field of REQUIRED_FIELDS) {
      assert.equal(typeof sat[field], 'string', `${sat.noradId}: ${field} must be a string`)
      assert.ok(sat[field].trim().length > 0, `${sat.noradId}: ${field} must not be empty`)
    }
    assert.ok(ALLOWED_ORBITS.has(sat.orbitType), `${sat.noradId}: invalid orbitType ${sat.orbitType}`)
    assert.ok(ALLOWED_GROUPS.has(sat.group), `${sat.noradId}: invalid group ${sat.group}`)
    assert.ok(Number.isFinite(sat.inclinationDeg), `${sat.noradId}: inclinationDeg must be finite`)
    assert.ok(Number.isFinite(sat.periodMinutes) && sat.periodMinutes > 0, `${sat.noradId}: periodMinutes must be > 0`)
  }
})
