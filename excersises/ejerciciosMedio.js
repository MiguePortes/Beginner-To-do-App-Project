//Nivel 2 Arreglos

//ejercicio 6
const Personas = ['Miguel', 'Juan', 'Marco', 'Diego'];
console.log(Personas);
console.log('Este arreglo tiene', + Personas.length +  'Personas');

//ejercicio 7
const array = [1,2,3,4,5,6];
for(arreglo of array){
    console.log(arreglo);
}

//ejercicio 8
const digitos = [1,2,3,4,5];
let total = 0;
for(i = 0; i < digitos.length; i++){
    total += digitos[i];
    console.log(total); 
}

//ejercicio 9
const arrays = [90,2,45,211,78];
console.log(Math.max(...arrays));

//ejercicio 10
const palabras = ['Casa', 'Silla', 'Laptop'];
const buscar = palabras.find((pal) => pal === 'Silla');
if(buscar){
    console.log(true);
} else {
    console.log(false);
}