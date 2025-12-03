const groups = ["SE-101", "SE-102"];


const withSE103 = [...groups, "SE-103"];


const withSE001 = ["SE-001", ...groups];

console.log("Original:", groups);
console.log("Add at end:", withSE103);
console.log("Add at start:", withSE001);
console.log("Original unchanged?", groups.length === 2);