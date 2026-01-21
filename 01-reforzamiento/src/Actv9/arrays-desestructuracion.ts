// 1. Crear un array
const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neimar Jr.'];
// Obtener datos por medio de desestructuración
const [data1, data2, data3] = characterNames;
console.log({ data1, data2, data3 });
const [,,neimar] = characterNames
console.log({neimar})
const returnArrayFn = () =>{
    return ['ABC',123] as const;
}

const [letters,numbers] = returnArrayFn();
console.log(letters,numbers)

// Definimos la función useState
function useState(initialValue: string): [string, (newValue: string) => void] {
  // Valor inicial
  const value: string = initialValue;

  // Función anónima (arrow function) que recibe un string e imprime en consola
  const setValue = (newValue: string): void => {
    console.log(newValue);
  };

  // Retorna un arreglo con [valor inicial, función]
  return [value, setValue];
}

// Ejemplo de uso
const [name, setName] = useState('Roberto Carlos');

console.log(name);        // Imprime "Roberto Carlos"
setName('Ronaldinho Gaucho'); // Imprime "Ronaldinho Gaucho"
