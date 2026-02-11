import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useDebounce — returns a debounced version of `value`.
 * The returned value only updates after `delay` ms have elapsed since the last change.
 *
 * @param {any}    value — value to debounce
 * @param {number} delay — debounce delay in ms (default 300)
 * @returns {any}  debounced value
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * useDebouncedCallback — returns a debounced version of a callback function.
 * Useful when you want to debounce event handlers directly.
 *
 * @param {Function} fn
 * @param {number}   delay
 * @returns {Function} debounced callback
 */
export function useDebouncedCallback(fn, delay = 300) {
  const timerRef = useRef(null);
  const fnRef    = useRef(fn);
  fnRef.current  = fn;

  const debounced = useCallback((...args) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fnRef.current(...args), delay);
  }, [delay]);

  // Cancel on unmount
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return debounced;
}

/**
 * useThrottle — limits how often a value can update.
 *
 * @param {any}    value
 * @param {number} limit — minimum ms between updates (default 500)
 * @returns {any}  throttled value
 */
export function useThrottle(value, limit = 500) {
  const [throttled,  setThrottled]  = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const elapsed = Date.now() - lastRan.current;
    if (elapsed >= limit) {
      setThrottled(value);
      lastRan.current = Date.now();
    } else {
      const timer = setTimeout(() => {
        setThrottled(value);
        lastRan.current = Date.now();
      }, limit - elapsed);
      return () => clearTimeout(timer);
    }
  }, [value, limit]);

  return throttled;
}

export default useDebounce;

// Updated: 2023-09-29

// Updated: 2023-10-17

// Updated: 2024-03-05

// Updated: 2024-04-27

// Updated: 2024-06-06

// Updated: 2024-08-14

// Updated: 2024-10-17

// Updated: 2025-01-01

// Updated: 2025-02-13

// Updated: 2025-02-27

// Updated: 2025-03-28

// Updated: 2025-04-03

// Updated: 2025-04-23

// Updated: 2025-05-16

// Updated: 2025-07-21

// Updated: 2025-09-16

// Updated: 2025-10-06

// Updated: 2026-02-11
