//lo siguiente es considerado buenas practicas. En lugar de else if anidado utilizo dos if en un funcion

const autenticado = true;

if (autenticado){
    console.log('El usuario esta autenticado');
}

const puntaje = 450;

function revisarPuntajes() { //El return en segmento if es ideal dentro de una funcion
    if (puntaje > 300){
        console.log('El puntaje es suficiente... Felicidades!');
        return; // Este return detiene la funcion en este punto y retorna el mensaje
    }

    if (puntaje > 400){ //Ya que la condicion anterior se cumple, solo el if anterior se ejecuta
        console.log('Excelente!!');
        return;
    }
}

revisarPuntajes();