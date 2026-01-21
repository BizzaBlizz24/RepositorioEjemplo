import './style.css'
import './Actv3/01template-html'
import { renderFase4TemplateHtml, templateHtmlReporte } from './Actv3/01template-html' // 1. Se consolidó la importación
import './Actv4/objetos-literales'
import { formartStudent, findCourseId, courses } from './Actv5/interfaces'
import './Actv6/array'
import './Actv7/functions'
import './Actv8/desestructuración'
import './Actv9/arrays-desestructuracion'
import './Actv11/promise'
import './Actv12/fecth-api'
import './Actv13/async.await'


const course = findCourseId(courses, '10000') // 2. Faltaba el paréntesis de cierre del llamado a la función findCourseId

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <div>
    ${renderFase4TemplateHtml()}
    ${templateHtmlReporte}
    </div> <div>
    <section>
        ${formartStudent({
            id: 'you-123',
            name: 'ToroMax',
            progress: 40
        })}
    </section> <section>
        <p> Curso: ${course?.id} </p>
        <p> Titulo ${course?.title} </p>
        <p> Horas del curso: ${course?.units} </p>
    </section> </div>` // Se eliminó el paréntesis sobrante al final