
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}

function average(...nums) {
  if (nums.length === 0) return NaN;
  return sum(...nums) / nums.length;
}

console.log("C3 – sum(1,2,3,4,5):", sum(1, 2, 3, 4, 5));           
console.log("C3 – average(10,20,30,40):", average(10, 20, 30, 40)); 
console.log("C3 – average():", average());                         