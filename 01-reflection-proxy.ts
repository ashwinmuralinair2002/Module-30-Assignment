// Assignment 1: Reflection and Proxy in JavaScript / TypeScript

interface Student {
  name: string;
  age: number;
  course: string;
}

const student: Student = {
  name: "Aarav",
  age: 20,
  course: "Full Stack Development",
};

// Intercept property reads and writes with Proxy
const studentProxy = new Proxy(student, {
  get(target, prop, receiver) {
    console.log(`[GET] Reading property "${String(prop)}"`);
    return Reflect.get(target, prop, receiver);
  },

  set(target, prop, value, receiver) {
    // Reject non-positive age
    if (prop === "age" && (typeof value !== "number" || value <= 0)) {
      console.log(`[SET] Rejected invalid age: ${value}`);
      return false;
    }

    console.log(`[SET] Updating property "${String(prop)}" to "${value}"`);
    return Reflect.set(target, prop, value, receiver);
  },
});

console.log("--- Accessing properties ---");
console.log("Name:", studentProxy.name);
console.log("Course:", studentProxy.course);

console.log("\n--- Updating properties ---");
studentProxy.age = 21;
console.log("Updated Age:", studentProxy.age);

console.log("\n--- Testing validation in set trap ---");
try {
  // In strict mode, returning false from a set trap throws a TypeError
  studentProxy.age = -5;
} catch (error) {
  console.log("Caught error as expected:", (error as Error).message);
}

console.log("\n--- Final student object ---");
console.log(student);
