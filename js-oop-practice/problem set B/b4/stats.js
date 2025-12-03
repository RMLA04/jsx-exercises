
import * as math from './mathUtils.js';

export function sum(numbers) {
  return numbers.reduce((acc, n) => math.add(acc, n), 0);
}

export function average(numbers) {
  if (numbers.length === 0) return 0;
  return math.divide(sum(numbers), numbers.length);
}