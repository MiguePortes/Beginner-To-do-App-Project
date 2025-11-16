//ejercicio 16
const Personas = [
    {
        nombre: 'miguel',
        edad: 21
    },
    {
        nombre: 'Juan',
        edad: 23
    },
    {
        nombre: 'Sol',
        edad: 11
    },
    {
        nombre: 'irvin',
        edad: 12
    }
];

//ejercicio 17
console.log(Personas);

//ejercicio 18
const newArray = Personas.filter((user) => user.edad !== 23);
console.log(newArray);

//ejercicio 19
const buscar = Personas.find((user)=> user.edad === 21);
buscar.edad = 23;
console.log(Personas);

//ejercicio 20 almacenar lista
localStorage.setItem('Persona', JSON.stringify(Personas));
//ver los registros
const ver = localStorage.getItem('Persona');
console.log(ver);