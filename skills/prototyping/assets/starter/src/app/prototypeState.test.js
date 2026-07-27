import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPrototypeState, transitionPrototype } from './prototypeState.js';

test('starter journey moves through its session states and resets', () => {
  const initial = createInitialPrototypeState();
  const active = transitionPrototype(initial, { type: 'start' });
  const complete = transitionPrototype(active, { type: 'complete' });

  assert.deepEqual(initial, { step: 'overview' });
  assert.deepEqual(active, { step: 'active' });
  assert.deepEqual(complete, { step: 'complete' });
  assert.deepEqual(transitionPrototype(complete, { type: 'reset' }), initial);
});
