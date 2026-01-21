/* Fase 1: Declaración básica de un objeto */
console.log('\n\n--- Crear un objeto ---\n\n');
const student = {
  name: 'Hugo',
  age: 21,
  active: true,
  major: 'Software Engineering',
};
console.log('Student:', student);


/* Fase 2: Acceder, actualizar y tratar propiedades inexistentes */
console.log('\n\n--- Acceso, actualización y propiedades inexistentes ---\n\n');
// Acceso
console.log(student.name); // dot access
console.log(student['major']); // bracket access

// Modificación
student.age = 22; // update
// @ts-ignore - Adding a new property dynamically for demonstration
student.semester = 3; // add new property

// Tratar con propiedades inexistentes
// @ts-ignore - Accessing a non-existent property for demonstration
console.log(student.notExists); // undefined
// @ts-ignore - Using optional chaining for demonstration
console.log(student.tutor?.name ?? 'No tutor'); // Encadenamiento opcional + nullish coalescing


/* Fase 3: Implementar Métodos y usar this en un objeto */
console.log('\n\n--- Métodos y this ---\n\n');
