const firstName: string = "Hugo";
const lastName: string = "Guerrero";
console.log("Hola " + firstName + " " + lastName);

console.log(`Hola ${firstName} ${lastName}`); //Backtick o comillas invertidas


const templetae =  `Desde aqui se puede crea
una cadena de texto
con saltos de linea
y tabulaciones
    como en un editor de texto
        y todo lo que escriba se respeta`;
console.log(templetae);

//Expresion matematica

console.log(`El resultado de 2 + 2 es: ${2 + 2}`);

let text = `He often heard it said that`

//Ejemplo de expresion matematica con ` y ${ }
let price = 1000;
let discount = 200;
let total = price - discount;
console.log(`El precio final es: ${total}`);

//Generr un templeta
let header = `Template String`;
let html_template = `<h2>${header}</h2>`
console.log(html_template);
