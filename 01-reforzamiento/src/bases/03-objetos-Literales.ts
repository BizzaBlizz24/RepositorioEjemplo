//Crea un objeto diferente a partir del objeto person utilizado el operador spred

console.log('\n --------3. Objetos literales--------\n');

//Crear un objeto literal
const person = {
    firstName:'Roberto',
    lastName: 'Carlos',
    age: 45
}

//Imprime valor de una propiedad de un objeto
console.log(person);
console.log(person.age);
console.log(person.firstName);
console.log(person.lastName);

//Modificar el valor de las propiedades de un objeto
person.firstName = 'Mario';
person.lastName = 'Almada';
person.age = 30;
console.log(person);

//Crear un Objeto denominado student apuntando a person
const student = person;
console.log(student.firstName);

student.firstName='Cristiano';
student.lastName='Ronaldo';
student.age=40;
console.log(student,person);

//Crear un objeto diferente a partir del Objeto person denominado empleado con los atributos de direccion la cual contiene postal code y city

