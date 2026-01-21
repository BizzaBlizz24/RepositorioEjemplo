console.log("Fase 1: Modelado base de interfaces");

//Modelado de una interface de Student
interface Student {
    readonly id: string;
    name: string;
    email?: string;
    progress: number;    
}

//Modelado de ina interface de Course
interface Course {
    readonly id: string;
    title: string;
    units: number;
}

//Crear un objeto apartir de la interface Student
const Student1: Student = {
    id: "67890",
    name: "Juan Perez",
    email: "juan@gmail.com",
    progress: 70
}

const Student2: Student = {
    id: "57558",
    name: "Hugo Guerrero",
    progress: 70
}
console.log('Student1', Student1);
console.log('Student2', Student2);

console.log("Fase 2: Inmutabilidad y colecciones legibler")

interface Enrrollement{
    studentId: string,
    courseId: string,
    status: 'active' | 'completed'| 'dropped';
}

const e1: Enrrollement ={
    studentId: 'stu-01',
    courseId: 'Mat-01',
    status: 'active'
}

//Declaramos un array que contendrá varios objetos
const students: ReadonlyArray<Student> =[
    {id: '123', name:'Yuyin', progress: 50},
    {id: '321', name:'Yuyin123', progress: 60},
    {id: '123456', name:'Yuyin312', progress: 70},
]

console.log(students)

export const courses: ReadonlyArray<Course>=[
    {id: '789', title: 'POO', units:20},
    {id: '987', title: 'Historia', units:30},
    {id: '10000', title: 'Español', units:40}
]

console.log(courses)

console.log("Fase 3: Composición extends y segregación de inerfaces");

interface withTimestamps{
    readonly createAt: Date;
    readonly updateAt: Date
}

interface EnrrollementStudent extends Student, withTimestamps{
    courseId: string;
}

const students3: EnrrollementStudent = {
    id: '22020220063',
    name: 'Patatin',
    progress: 90, 
    courseId: 'C-102',
    createAt: new Date,
    updateAt: new Date
}

console.log(students3)

//Fase 4
console.log("Fase 4: Funciones puras que consumen interface")

export function formartStudent(s: Student): string{
    const phormat= Math.max(0, Math.min(100, s.progress));
    return `${s.name} lleva de avance ${phormat}%`
}

//Fase 5

export function findCourseId(list: ReadonlyArray<Course>, id:string): Course | undefined{
    return list.find(c => c.id === id);
}

export default{
    Student1,
    Student2,
    students3,
    formartStudent, 
    e1
}

//Fase 5

export interface Success <T> {ok: true; data: T}
export interface Failure {ok: false, error: string}

export type result<T> = Success<T> | Failure;

export function getStudent (id: string): result<Student>{
    const found = students.find(s=> s.id === id);
    return found ? {ok: true, data: found}: {ok:false,error:'Student not found'}
}

export function renderResult<T>(r: result<T>,onOK:(v:T)=> string): string{
    switch(r.ok){
        case true: return onOK(r.data);
        case false: return `${r.error}`
    }
}

const findStudent = getStudent(`321`);
console.log(findStudent)

function renderList (tittle: string,items: ReadonlyArray<string>): string{
    return `
    <h2>${tittle}</h2>
    <ul>
    ${items.map(item => `<li>${item}</li>`).join('')}
    </ul>
    `;
}

