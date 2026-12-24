import { describe, it, expect } from 'vitest';
import { parseMarkers } from '../src/markers.js';

// scry-spec v1.3.3, FR1 "Closing Sentinel Line": a line closes a block only if
// the sentinel @scry.T.end is all that remains after removing leading
// whitespace, one host comment-opening prefix and one host comment-closing suffix.

describe('Test 37 (v1.3.3): closing sentinel with host delimiters closes', () => {
  it('HTML comment: `@scry.bind.end -->` closes; `-->` is not trailing text', () => {
    const content = [
      '<!-- @scry.bind impl~aabbccdd spec.X~abcd1234#FR1',
      'a note',
      '@scry.bind.end -->',
    ].join('\n');
    const result = parseMarkers(content, 'test.md');
    expect(result.bindings).toHaveLength(1);
    expect(result.bindings[0].comment).toBe('a note');
  });

  it('C block comment: `@scry.bind.end */` closes; `*/` is not trailing text', () => {
    const content = [
      '/* @scry.bind impl~aabbccdd spec.X~abcd1234#FR1',
      'a note',
      '@scry.bind.end */',
    ].join('\n');
    const result = parseMarkers(content, 'test.c');
    expect(result.bindings).toHaveLength(1);
    expect(result.bindings[0].comment).toBe('a note');
  });
});
