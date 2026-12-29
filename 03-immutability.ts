// Assignment 3: Immutable Data Structures

import { produce } from "immer";

// Immutability means data cannot be changed after it is created.
// Instead of mutating existing data, we create a new copy with the updates.
// Directly modifying existing data can cause unexpected bugs when multiple parts
// of an app share the same reference, making state changes hard to track.

interface Student {
  name: string;
  age: number;
  course: string;
}

// 1. Updating an object using the spread operator
const student: Student = {
  name: "Meera",
  age: 22,
  course: "Web Development",
};

// The spread operator (...) copies all properties into a new object,
// then overrides only the properties we want to change.
const updatedStudent: Student = {
  ...student,
  age: 23,
};

console.log("--- Object Update (Spread Operator) ---");
console.log("Original student:", student);
console.log("Updated student: ", updatedStudent);

// 2. Immutable array operations using spread and array methods
const scores: number[] = [80, 85, 90];

// Adding an element without modifying the original array
const addedScores = [...scores, 95];

// Removing an element (remove 85) without modifying the original array
const removedScores = scores.filter((score) => score !== 85);

// Updating an element (change 80 to 82) without modifying the original array
const updatedScores = scores.map((score) => (score === 80 ? 82 : score));

console.log("\n--- Array Updates (Immutable) ---");
console.log("Original scores:", scores);
console.log("After adding:   ", addedScores);
console.log("After removing: ", removedScores);
console.log("After updating: ", updatedScores);

// 3. Updating an object using Immer's produce()
// Immer lets us write simple "mutating" code on a temporary draft object,
// and produce() automatically creates a brand-new immutable copy for us.
const immerUpdatedStudent = produce(student, (draft) => {
  draft.course = "Advanced Web Concepts";
});

console.log("\n--- Object Update (Immer produce) ---");
console.log("Original student:      ", student);
console.log("Immer updated student: ", immerUpdatedStudent);

