const name = 'Hugo';
const curso = 'JS/TS';
const msg1 = `Hola ${name} bienvenido al curso de ${curso}`;
// Corrección: Se arregló el template string para mostrar la fecha correctamente.
const msg2 = `Hoy es ${new Date().toLocaleDateString()}`;
console.log(msg1, msg2);

const a = 10;
const b = 20;
// Se agregó la anotación de tipo 'number' a 'n' para evitar el error de tipo implícito 'any'.
const etiqueta = (n: number) => (n % 2 === 0 ? 'par' : 'impar');
console.log(`El numero ${a} es ${etiqueta(a)}`);
console.log(`El numero ${b} es ${etiqueta(b)}`);

const ayuda=`

Comando utiles:
  - npm run dev : para iniciar el servidor de desarrollo
  - npm run build : para construir el proyecto para producción
  - npm run preview : para previsualizar la construcción de producción
`
console.log(ayuda.trim()); // trim() para eliminar espacios en blanco al inicio y final de la cadena

// Fase 4. Template para HTML. [cite: 35]
export function renderFase4TemplateHtml() { 
  const alumno = { nombre: 'Hugo Guerrero', avance: 85, tema: 'Template Strings' }; 
  const tarjeta = `
    <article class="card">
      <h2>${alumno.nombre}</h2>
      <p>Tema: <strong>${alumno.tema}</strong></p>
      <p>Avance: ${alumno.avance}%</p>
    </article>
  `;
  return tarjeta;
}

// Fase 5. Formateo básico de números y fechas. [cite: 57]
const precio = 1234.5; 
const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio);
const hoy = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(new Date());
console.log(`Total: ${mxn} | Fecha: ${hoy}`);

// Fase 6. Mini-reto. [cite: 63]
const reporte = { curso: 'JS/TS Bases', unidad: 1, temas: ['Variables', 'Template Strings', 'Funciones'], completado: 0.4}; 
export const templateHtmlReporte = `
  <section>
    <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3>
    <p>Temas: ${reporte.temas.join(', ')}</p>
    <p>Progreso: ${Math.round(reporte.completado * 100)}%</p>
  </section>
`; 