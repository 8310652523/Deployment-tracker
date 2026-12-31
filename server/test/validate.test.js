import test from 'node:test';
import assert from 'node:assert';
import { checkCredentials } from '../src/validate.js';

test('accepts valid credentials', () =>
  assert.equal(checkCredentials({ email: 'a@b.com', password: 'longenough' }), null));
test('rejects a bad email', () =>
  assert.ok(checkCredentials({ email: 'abc', password: 'longenough' })));
test('rejects a short password', () =>
  assert.ok(checkCredentials({ email: 'a@b.com', password: '123' })));
