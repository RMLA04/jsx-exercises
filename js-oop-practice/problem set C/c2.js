
const baseUser = { name: "Aida", role: "student" };
const extra = { group: "SE-101", active: true };


const userProfile = { ...baseUser, ...extra };


const promotedUser = { ...userProfile, role: "class_rep" };

console.log("C2 – userProfile:", userProfile);
console.log("C2 – promotedUser:", promotedUser);
console.log("Original baseUser unchanged:", baseUser);