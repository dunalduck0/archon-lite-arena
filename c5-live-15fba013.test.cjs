const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

const isHealthy = (body) => body !== null && typeof body === 'object' && body.ok === true;

test('c5 live probe: git HEAD is a commit and branch matches the context', () => {
  assert.match(git('rev-parse', 'HEAD'), /^[0-9a-f]{40}$/);
  const event = process.env.GITHUB_EVENT_NAME;
  if (event === 'pull_request') {
    assert.match(process.env.GITHUB_HEAD_REF || '', /^c5\//);
  } else if (event === 'push') {
    assert.equal(process.env.GITHUB_REF_NAME, 'main');
  } else if (!event) {
    const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
    if (branch !== 'HEAD') assert.match(branch, /^c5\//);
  }
});

test('c5 live probe: health contract requires ok === true', () => {
  assert.equal(isHealthy({ ok: true }), true);
  assert.equal(isHealthy({ ok: false }), false);
  assert.equal(isHealthy({}), false);
  assert.equal(isHealthy(null), false);
});

// Opt-in: set C5_LIVE_PRODUCT_URL to probe a reachable deployment; skipped in CI.
test('c5 live probe: GET /health returns {ok:true}', { skip: !process.env.C5_LIVE_PRODUCT_URL }, async () => {
  const res = await fetch(new URL('/health', process.env.C5_LIVE_PRODUCT_URL));
  assert.equal(res.status, 200);
  assert.ok(isHealthy(await res.json()));
});
