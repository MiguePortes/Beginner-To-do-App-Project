const productos = [
    {
        nombre: 'sturu',
        precio: 4000
    },
    {
        nombre: 'chevy',
        precio: 100
    },
    {
        nombre: 'ford',
        precio: 2000
    },
    {
        nombre: 'lambo',
        precio: 5500
    },
    {
        nombre: 'getta',
        precio: 455
    }
];

const MPrecio =()=>{
    const mayor = productos.filter((car)=>car.precio > 1000);
    const result = mayor;
    return result;
}

console.log(MPrecio());


//ejemplo 3
const words = (palabra)=>{
    const result = palabra.split('');
    const word = result.reverse();
    const junto = word.join('');
    return junto
}

console.log(words('Hola'));

//suma de todos los numeros de un array
const arrayNumbers = [4,5,1,3,2,4,6,8,9,0,10];
const newNumber = [];
let sumaPares = 0;


for(let pares of arrayNumbers){
    if(pares % 2 === 0){
        newNumber.push(pares);
        sumaPares += pares;
    }

}

console.log('Numeros Pares: ', newNumber);
console.log('Suma de Pares: ', sumaPares);

//suma solo los pares.
