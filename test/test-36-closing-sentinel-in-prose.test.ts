import { describe, it, expect } from 'vitest';
import { parseMarkers } from '../src/markers.js';

// scry-spec v1.3.3, FR1 "Closing Sentinel Line": a line closes a block only if
// the sentinel @scry.T.end is all that remains after removing leading
// whitespace, one host comment-opening prefix and one host comment-closing suffix.

describe('Test 36 (v1.3.3): sentinel text inside a prose line does not close', () => {
  it('closes only at the bare sentinel line; prose mention stays in the comment', () => {
    const content = [
      '# @scry.bind impl~aabbccdd spec.X~abcd1234#FR1',
      '# the block ends at @scry.bind.end, written alone on its own line',
      '# @scry.bind.end',
      'def func(): pass',
    ].join('\n');
    const result = parseMarkers(content, 'test.py');
    expect(result.bindings).toHaveLength(1);
    expect(result.bindings[0].comment).toBe(
      'the block ends at @scry.bind.end, written alone on its own line',
    );
  });
});
