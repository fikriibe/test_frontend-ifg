import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "../debounce";

describe('debounce', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('dont call before timer', () => {
    const fn = vi.fn()
    debounce(fn, 300)("a")
    expect(fn).not.toHaveBeenCalled()
  })

  it('called after timer', () => {
    const fn = vi.fn()
    debounce(fn, 300)("b")
    vi.advanceTimersByTime(300)
    expect(fn).toHaveBeenCalled()
  })

  it('called only last call', () => {
    const fn = vi.fn()
    const debounced = debounce(fn, 300)
    debounced("S")
    debounced("Sa")
    debounced("Sam")
    vi.advanceTimersByTime(300)
    expect(fn).toHaveBeenCalledOnce()
    expect(fn).toHaveBeenCalledWith('Sam')
  })
})
