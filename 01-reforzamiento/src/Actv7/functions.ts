function greet (name:string): string{
    return `Hola ${name}`
}

const message = greet ('Yuyin');

console.log(message);

const greet2 = (name:string): string =>{
    return `Hola ${name}`
}

const message2  = greet2 ('Yuyito');

console.log(message, message2)

// 5. Tarea: Convierte la siguiente función a una función de arrow function.

// Función original
function getUser() {
  return {
    uid: 'ABC-123',
    username: 'elprofesor',
  };
}

// Función convertida a Arrow Function
const getUserArrow = () => ({
  uid: 'ABC-123',
  username: 'elprofesor',
});

const user = getUserArrow();
console.log(user);

// Fase 5: Parámetros opcionales, por defecto, rest y "named params"

// 11. Parámetros opcionales (title?)
function greet3(name: string, title?: string): string {
    return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

// 12. Parámetros por defecto (count = 2, char = ' ')
function padLeft(text: string, count: number = 2, char: string = ' '): string {
    return char.repeat(count) + text;
}

// 13. Rest parameters (...values)
function average(...values: number[]): number {
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
}

// 14. Parámetros con nombre vía objeto
// Primero, definimos el tipo para las opciones
type FormatOpts = { upper?: boolean; trim?: boolean; prefix?: string };

// Luego, la función que usa el objeto de opciones con desestructuración y valores por defecto
function formatText(text: string, { upper = false, trim = true, prefix = '' }: FormatOpts = {}): string {
    const cleaned = trim ? text.trim() : text;
    const core = upper ? cleaned.toUpperCase() : cleaned;
    return `${prefix}${core}`;
}


// 15. Prueba de las funciones de la fase 5
console.log("--- Pruebas de greet3 ---");
console.log(greet3('Ana'));
console.log(greet3('Ana', 'Dr.'));

console.log("\n--- Pruebas de padLeft y average ---");
console.log(padLeft('TS', 3, '-'));
console.log(average(10, 20, 30));

console.log("\n--- Prueba de formatText ---");
console.log(formatText(' hello ', { upper: true, prefix: '> ' }));
