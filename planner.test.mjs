import assert from 'node:assert/strict';
import test from 'node:test';
import { plan } from './planner.mjs';
test('Граница дня и перенос остатка', () => {
  const tasks = [3, 5, 1].map((minutes, i) => ({ title: String(i), minutes }));
  assert.deepEqual(plan({ capacity: 4, tasks }).map(r => [r.day, r.title, r.minutes]),
    [[1,'0',3],[1,'1',1],[2,'1',4],[3,'2',1]]);
});
test('Пустой список и ошибочные данные', () => {
  assert.deepEqual(plan({ capacity: 1, tasks: [] }), []);
  assert.throws(() => plan({ capacity: 0, tasks: [] }));
  assert.throws(() => plan({ capacity: 1, tasks: [{ title: 'X', minutes: -2 }] }));
});
