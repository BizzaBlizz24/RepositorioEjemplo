const myaArray: number[] =[1,2,3,4,5,6,7,8,9]

for (const myNumber of myaArray){
    console.log(myNumber)
}

myaArray.push(10);
myaArray.push(11);

console.log(myaArray)

const myArray2 = [...myaArray];
console.log({myaArray, myArray2}) //

myArray2.push(10);
myArray2.push(11);
myArray2.push(12);

console.log({myaArray,myArray2})

// 7. Declaración y tipado básico
// 8. Patrón inmutable: crea NUEVOS arreglos

const base: ReadonlyArray<number> = [10, 20, 25, 40, 50, 5, 30];

// toSorted requiere target moderno; usa copia + sort para asegurar compatibilidad:
const sortedCopy = [...base].sort((a, b) => a - b); // Crea una copia ordena de menor a mayor.
const addedCopy = [...base, 40];                    // Crea una copia de base y agrega el 40.
const filtered = base.filter(n => n > 15);          // Crea una copia filtrada con numeros mayores 15

// Imprime los resultados:
console.log('base:', base,
            'sortedCopy:', sortedCopy,
            'addedCopy:', addedCopy,
            'filtered:', filtered);