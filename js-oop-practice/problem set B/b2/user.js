
let counter = 0;

export default function createUser(name, role = 'user') {
  counter++;
  return {
    id: counter,
    name,
    role
  };
}