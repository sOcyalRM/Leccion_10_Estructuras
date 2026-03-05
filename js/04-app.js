//Operador Mayor e igual que, menor e igual que con elseif

const dinero = 400;
const totalAPagar = 500;
const tarjeta = false;
const cheque = false;

if (dinero >= totalAPagar){
    console.log("Si, Puedo pagar");//Cada una de estas opciones es evaluada
} else if( tarjeta){
    console.log ("Si, puedo pagar con tarjeta");// Si todas son falsas
} else if(cheque){
    console.log ("Si, puedo pagar con cheque");//Se aplica el else final
}else {
    console.log("Fondos insuficientes");
}