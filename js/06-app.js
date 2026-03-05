const usuario = false; //Usuario autenticado
const puedePagar = true; //Puede pagar

if (usuario && puedePagar){ //Revisa y muestra primera condicion que se cumple
    console.log('Puede pagar y esta autenticado');
} else if (!usuario){
    console.log("No eres usuario. Por favor crea una cuenta")
}else {
    console.log('No puede comprar');
}