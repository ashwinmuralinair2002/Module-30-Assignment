// Assignment 3: Immutable Data Structures

import { produce } from "immer";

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

const updatedStudent: Student = {
  ...student,
  age: 23,
};

console.log("--- Object Update (Spread Operator) ---");
console.log("Original student:", student);
console.log("Updated student: ", updatedStudent);

// 2. Immutable array operations
const scores: number[] = [80, 85, 90];

const addedScores = [...scores, 95];

const removedScores = scores.filter((score) => score !== 85);

const updatedScores = scores.map((score) => (score === 80 ? 82 : score));

console.log("\n--- Array Updates (Immutable) ---");
console.log("Original scores:", scores);
console.log("After adding:   ", addedScores);
console.log("After removing: ", removedScores);
console.log("After updating: ", updatedScores);

// 3. Updating an object using Immer produce
const immerUpdatedStudent = produce(student, (draft) => {
  draft.course = "Advanced Web Concepts";
});

console.log("\n--- Object Update (Immer produce) ---");
console.log("Original student:      ", student);
console.log("Immer updated student: ", immerUpdatedStudent);

