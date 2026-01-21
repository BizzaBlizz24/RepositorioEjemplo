// Fase 1: Bases de la desestructuración.

interface Person {
    name: string;
    age:  number;
    key:  string;
}
// 1. Crear un objeto denominado person [cite: 31, 32, 33, 34, 35, 36]
const person: Person = {
    name: 'Tony Start',
    age: 42,
    key: 'Iroman'
};



// 2. Desestructurar person para almacenar sus propiedades en constantes [cite: 37, 38]
const { name, age, key } = person;
console.log({ name, age, key }); // Imprime como un objeto [cite: 39]
console.log(name, age, key); // Imprime solo el valor de las propiedades [cite: 40]

// 3. Usar alias como nombre para almacenar el valor de las propiedades [cite: 41, 42]
const { name: nameHero, age: ageHero, key: keyHero } = person;
console.log({ nameHero, ageHero, keyHero }); // Imprime como un objeto [cite: 42, 43]

// Fase 2. Trabajar con funciones, objetos, interfaces y desestructuración

// 4. Crear una nueva interface denominado Hero [cite: 45, 46, 47, 48, 49, 50, 51]
interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

// 6. Mejora la estructura de la función useContext [cite: 63]
// (Esta es la versión mejorada que desestructura los parámetros directamente) [cite: 64, 65, 66]
const useContext = ({ name, age, key, rank }: Hero) => {
    return {
        keyName: key,      
        user: {             
            name,           
            age
        },
        rank: rank          
    }
};

// 7. Invoca la función useContext() utilizando el objeto person 
const context = useContext(person); 
console.log(context); 

// 8. Ahora desestructura el objeto obtenido de la llamada de useContext 
const { keyName, user, rank } = useContext(person); 
console.log({ keyName, user, rank }); 

// 9. A continuación, desestructura el objeto user y cambiar los nombres de las propiedades por alias [cite: 79]
const { name: nameH, age: ageH } = user; 
console.log({ keyName, nameH, ageH, rank }); 