{
const a = 1; // solo aquí
let b = 2; // solo aquí
var c = 3; // ¡sale del bloque!
}
console.log(typeof a); // a da error debido a que es una constante de bloque
console.log(typeof b); // b da error debido a que es una variable de bloque
console.log(c); // 3 ← var “escapa” del bloque

console.log(x); // El error es porque x no ha sido declarada aún
let x = 10;
console.log(y); // El "error" es porque no detecta, pero si se ejecuta lo detectará despues porque es de tipo var aunque y me lanza undefined.
var y = 20; // var se "eleva" pero no su asignación

const user = { id: 1, name: 'Ana' }; //Se declara una constante que referencia a un objeto
user.name = 'Ana María'; // Permite la mutación del objeto (en este caso, cambiar el nombre)
user = { id: 2 } // No se puede reasignar a la referencia del objeto

const nums = [1, 2, 3]; //Se declara una constante que referencia a un arreglo
nums.push(4); // El metodo push permite agregar un elemento al arreglo (Osea mutar el arreglo)
nums = [] // No se puede reasignar a la referencia del arreglo