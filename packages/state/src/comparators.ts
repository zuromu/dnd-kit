export function deepEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) {
    return true;
  }

  if (a === null || b === null) return false;

  if (typeof a === 'function' && typeof b === 'function') {
    return a === b;
  }

  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) {
      return false;
    }

    for (const value of a) {
      if (!b.has(value)) {
        return false;
      }
    }

    return true;
  }

  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) {
      return false;
    }

    const hasDifferentValues = a.some(
      (value, index) => !deepEqual(value, b[index])
    );

    return !hasDifferentValues;
  }

  if (typeof a === 'object' && typeof b === 'object') {
    const aTag = Object.prototype.toString.call(a);
    const bTag = Object.prototype.toString.call(b);

    if (aTag !== bTag) return false;

    if (aTag === '[object Date]') {
      const aDate = a as unknown as Date;
      const bDate = b as unknown as Date;
      return Object.is(aDate.getTime(), bDate.getTime());
    }

    if (aTag === '[object RegExp]') {
      const aRegExp = a as unknown as RegExp;
      const bRegExp = b as unknown as RegExp;
      return (
        aRegExp.source === bRegExp.source && aRegExp.flags === bRegExp.flags
      );
    }

    if (aTag === '[object Map]') {
      const aMap = a as unknown as Map<unknown, unknown>;
      const bMap = b as unknown as Map<unknown, unknown>;

      if (aMap.size !== bMap.size) return false;

      for (const [key, value] of aMap) {
        if (!bMap.has(key) || !deepEqual(value, bMap.get(key))) return false;
      }

      return true;
    }

    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;

    const hasDifferentValues = aKeys.some(
      (key) => !deepEqual(a[key as keyof T], b[key as keyof T])
    );

    return !hasDifferentValues;
  }

  return false;
}
