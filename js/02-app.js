const puntaje  = 1000;
const puntaje2 = "1000";


console.log(typeof(puntaje));
console.log(typeof(puntaje2));

//if (puntaje == "1000"){  //El comparador == solo observa el valor absoluto del argumento a comparar
//    console.log('Es igual')
//}

if (puntaje !== "1000"){ // tanto !== como === son operadores estrictos que comparan tipo y luego el valor
    console.log('Si, es diferente'); // != y == no son operadores estrictos
} else {
    console.log('Son Iguales')
}