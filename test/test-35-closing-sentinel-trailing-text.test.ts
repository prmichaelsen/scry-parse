import { describe, it, expect } from 'vitest';
import { parseMarkers } from '../src/markers.js';

// scry-spec v1.3.3, FR1 "Closing Sentinel Line": a line closes a block only if
// the sentinel @scry.T.end is all that remains after removing leading
// whitespace, one host comment-opening prefix and one host comment-closing suffix.

describe('Test 35 (v1.3.3): closing sentinel with trailing text does not close', () => {
  it('treats `@scry.bind.end impl~...` as body text; no closer, no comment', () => {
    const content = [
      '# @scry.bind impl~aabbccdd spec.X~abcd1234#FR1',
      '# a note',
      '# @scry.bind.end impl~aabbccdd',
      'def func(): pass',
    ].join('\n');
    const result = parseMarkers(content, 'test.py');
    expect(result.bindings).toHaveLength(1);
    expect(result.bindings[0].localId).toBe('impl~aabbccdd');
    expect(result.bindings[0].comment).toBeNull();
    expect(result.bindings[0].span).toBeNull();
  });
});
