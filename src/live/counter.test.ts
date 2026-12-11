import { describe, expect, it } from 'vitest';
import { makeCounter } from './counter';

describe('test counter', () => {
  it('makeCounter makes a simple addition', () => {
    const counter = makeCounter();
    counter.increment();
    counter.increment();
    expect(counter.get()).toBe(2);
  });

  it('two counters do not share their count', () => {
    const a = makeCounter();
    const b = makeCounter();
    a.increment();
    a.increment();
    expect(b.get()).toBe(0);
  });
});
