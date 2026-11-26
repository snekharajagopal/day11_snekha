// write deepEqual(a, b) for plain objects and arrays without libraries
const deepEqual = (a, b) => {
  if (a === b) {
    return true;
  }

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) {
      return false;
    }

    if (!deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
};
console.log(deepEqual(
  { name: "Asha", marks: [80, 90] },
  { name: "Asha", marks: [80, 90] }
)); 

console.log(deepEqual(
  { name: "Asha", marks: [80, 90] },
  { name: "Asha", marks: [80, 70] }
)); 