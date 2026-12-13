import test from 'node:test';
import assert from 'node:assert/strict';
import { discussionPriorities } from '../src/lib/discovery.ts';

const empty = { industry: 'Other', team: 'Unknown', goal: 'Explore options', tools: [], areas: [] };
test('unspecified gaps ask for a walkthrough rather than assigning risk or recommending software', () => {
  assert.deepEqual(discussionPriorities(empty), ['Walk through one recent piece of work and clarify the main goal before choosing a tool.']);
});
test('existing spreadsheets and CRM trigger dependency and configuration checks before replacement', () => {
  const result = discussionPriorities({ ...empty, tools: ['Spreadsheets', 'CRM / job software'] });
  assert.equal(result.length, 2);
  assert.match(result[0], /dependencies/);
  assert.match(result[1], /before considering replacement/);
});
test('lead goal includes follow-up and attribution even when no gaps were selected', () => {
  const result = discussionPriorities({ ...empty, goal: 'Manage leads' });
  assert.equal(result.length, 2);
  assert.ok(result.some(text => text.includes('consent')));
});
test('overlapping signals do not duplicate priorities and restricted scope is explicit', () => {
  const result = discussionPriorities({ ...empty, goal: 'Manage leads', tools: ['Marketing tools'], areas: ['Marketing and attribution', 'Finance, HR or payroll'] });
  assert.equal(result.length, 3);
  assert.equal(new Set(result).size, result.length);
  assert.ok(result.some(text => text.includes('specialist review')));
});
