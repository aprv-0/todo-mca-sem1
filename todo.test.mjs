import test from 'node:test';
import assert from 'node:assert/strict';

test('adds a todo item', () => {
  const todos = [];
  todos.push({ id: 1, text: 'Complete CI assignment', done: false });
  assert.strictEqual(todos.length, 1);
});