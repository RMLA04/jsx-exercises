
function maxScore(first, ...rest) {
  if (first === undefined) return -Infinity;
  return Math.max(first, ...rest);
}


function findMax(...scores) {
  // Math.max() with no arguments conveniently returns -Infinity,
  // so we don't need an explicit check for an empty array.
  // This is a more concise and idiomatic way to achieve the same result.
  return Math.max(...scores);
}

console.log("C8 – maxScore(10, 55, 99, 33):", maxScore(10, 55, 99, 33));
console.log("C8 – findMax(88, 77, 95):", findMax(88, 77, 95));          
console.log("C8 – findMax():", findMax());                               