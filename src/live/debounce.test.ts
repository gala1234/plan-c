import { describe, expect, it, vi } from 'vitest';
import { debounceFunction } from './debounce';

describe('test debouncer', () => {
  it('how many times fn is executed right after 3 calls', () => {
    vi.useFakeTimers();
    const spyFunction = vi.fn();
    const debounce = debounceFunction(spyFunction, 300);

    // case 1:
    debounce();
    debounce();
    debounce();
    expect(spyFunction).toHaveBeenCalledTimes(0);

    // case 2:
    vi.advanceTimersByTime(300);

    expect(spyFunction).toHaveBeenCalledTimes(1);
  });
});
