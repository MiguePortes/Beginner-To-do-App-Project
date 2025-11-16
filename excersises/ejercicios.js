 let numero1 = 20;
 let numero2 = 40;
 let resultado = numero1 + numero2;
 console.log('El resultado de la Suma es:' + resultado);

 //ejercicio2
 // let numero = prompt('introduce un numero:');
 if (numero % 2 === 0){
     console.log('El numero es Impar');
 } else {
     console.log('El numero es Par');
 }

 //ejercico3
 let numeros = [10,50];
 console.log(Math.max(...numeros));

 //ejercicio4
 let i = 0;
 for(let i = 0; i < 11; i++){
     console.log(i);
 }

//ejercicio5
let numero = 5;
for(let i = 0; i < 11; i++){
    console.log(`${numero} x ${i} = `, numero * i);
}
