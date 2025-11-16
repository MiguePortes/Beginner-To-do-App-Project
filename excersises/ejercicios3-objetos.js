//ejercicio 11
const Persona ={
    nombre: 'Miguel',
    edad: 21,
    correo: 'miguel@gmail.com'
}
console.log(Persona);

//ejercicio 12
console.log(Persona.nombre);

//ejercicio 13

const Personas = [
    {
        nombre: 'Marcos',
        edad: 27,
        correo: 'marcos@gmail.com'
    },
    {
        nombre: 'Juan',
        edad: 22,
        correo: 'juan@gmail.com'
    },
    {
        nombre: 'Aris',
        edad: 23,
        correo: 'aris@gmail.com'
    },
    {
        nombre: 'alex',
        edad: 12,
        correo: 'alex@gmail.com'
    },
    {
        nombre: 'Diego',
        edad: 18,
        correo: 'diego@gmail.com'
    }
];


for(peop of Personas){
    console.log(peop.nombre);
}

//ejercicio 14
const mayores = Personas.filter((user) => user.edad > 20);
console.log(mayores);

//ejercico 15
const CPersonas = Personas.length;
console.log(CPersonas);