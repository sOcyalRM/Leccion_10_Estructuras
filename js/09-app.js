//El siguiente es el operador ternario como remplaso de if y else

const autenticado = true;
const puedePagar = false;

//console.log(autenticado ? 'Si, Esta autenticado' : 'No esta autenticado' );

//Operador ternario anidado
console.log(autenticado ? puedePagar ? 'Esta autenticado y puede pagar' : 'Si esta autenticado, no puede pagar' 
: 'No puede pagar');
//En la segunda condicion la primera sentencia es verdadera y la segunda falsa, 