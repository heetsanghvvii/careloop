import assert from 'node:assert';
import { getFollowUpReasons } from '../src/data/followUpRule.js';

const now = new Date('2026-06-10T12:00:00Z').getTime();
const client = (over) => ({ enrollmentStatus: 'active', currentDay: 10, completionRate: 80, lastActivityDate: '2026-06-10', ...over });
const reasons = (over) => getFollowUpReasons(client(over), now);

assert.deepStrictEqual(reasons({}), [], 'healthy client is not flagged');
assert.deepStrictEqual(reasons({ completionRate: 60 }), [], 'exactly 60% is not flagged');
assert.deepStrictEqual(reasons({ completionRate: 59 }), ['Adherence is 59%, below 60%']);
assert.deepStrictEqual(reasons({ lastActivityDate: '2026-06-08' }), [], '2 days inactive is not flagged');
assert.deepStrictEqual(reasons({ lastActivityDate: '2026-06-07' }), ['No check-in for 3 days']);
assert.strictEqual(reasons({ completionRate: 42, lastActivityDate: '2026-06-06' }).length, 2, 'both reasons are shown');
assert.deepStrictEqual(reasons({ currentDay: 1, completionRate: 0 }), [], 'day 1 clients are not flagged');
assert.deepStrictEqual(reasons({ enrollmentStatus: 'completed', completionRate: 10 }), [], 'finished clients are not flagged');
assert.deepStrictEqual(reasons({ archived: true, completionRate: 10 }), [], 'archived clients are not flagged');

console.log('ALL 9 FOLLOW-UP RULE CHECKS PASSED');
