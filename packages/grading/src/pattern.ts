import { RE2 } from 're2-wasm';

// Validation and grading share compiled rules to stay within the WASM heap.
const patterns = new Map<string, RE2>();
export function compilePattern(config: { pattern: string; flags?: string }) {
  const flags = config.flags?.includes('i') ? 'iu' : 'u';
  const key = flags + ':' + config.pattern;
  let pattern = patterns.get(key);
  if (!pattern) {
    pattern = new RE2(config.pattern, flags);
    patterns.set(key, pattern);
  }
  return pattern;
}
