// Declaramos las variables que almacenaran cada una de las caras de los dados
let dado1 = 0, dado2 = 0, dado3 = 0, pj1 = 0, pj2 = 0, rondas = 0, contador = 1 ;

//Creamos una función para generar las caras de los dados aleatoriamente y para mostrar las imagenes del jugador correspondiente
function dados(img1, img2, img3) {
    //Generamos los números aleatorios de las caras de los dados
    //Math.floor() --> Es un metodo que se utiliza para redondear hacia abajo
    //Math.random() --> Es un metodo que se utiliza para generar un número aaleatorio entre 0 y 1
    dado1 = Math.floor(Math.random() * 6) + 1;
    dado2 = Math.floor(Math.random() * 6) + 1;
    dado3 = Math.floor(Math.random() * 6) + 1;

    //Sustituimos la imagen actual por la cara de uno de los dados
    //Utilizamos interpolacion de variables <<${variable}>> con las comillas invertidas para que la imagen sea la correcta segun la cara generada aleatoriamente
    img1.src = `imagenes/${dado1}.jpg`;
    img2.src = `imagenes/${dado2}.jpg`;
    img3.src = `imagenes/${dado3}.jpg`;
    console.log(dado1,dado2,dado3); 
}

// Creamos una funcion donde calculamos el puntaje optenido del jugador
function calcularPuntaje(d1,d2,d3){
    // operadores logicos y -> &&, o-> ||, no -> !
    if(d1 == d2 && d1 == d3)
        return 15;
    else if (d1 == d2 || d1 == d3 || d2 == d3)
        return 8;
    else if (d1+d2+d3 > 15)
        return 10;
    else if (d1+d2+d3 < 10)
        return 5;
    else
        return 6; 
}
function finDelJuego() {
}
//Almacenamos en la variable btnj1 el objetivo que se encuentra en código HTML del jugador 1
//document --> Hace referencia a la página HTML
//getElementById() --> Es un metodo que se utiliza para obtener el objeto HTML a través de su ID
let btnj1 = document.getElementById("btnj1");
let btnj2 = document.getElementById("btnj2");

//addEventListener(evento, callback) --> Es un metodo que sirve para asignar eventos a un objeto. En este caso, se asignará el evento click
btnj1.addEventListener("click", () => {
    //Mostrar las imagenes de las caras de los dados que obtuvimos aleatoriamente
    let img1j1 = document.getElementById('img1j1');
    let img2j1 = document.getElementById('img2j1');
    let img3j1 = document.getElementById('img3j1');
    dados(img1j1, img2j1, img3j1);
    pj1 += calcularPuntaje(dado1,dado2,dado3);
    document.getElementById("puntaje1").innerText = pj1;
    btnj1.disabled = true;
    btnj2.disabled = false;
})

btnj2.addEventListener("click", () => {
    let img1j2 = document.getElementById("img1j2");
    let img2j2 = document.getElementById("img2j2");
    let img3j2 = document.getElementById("img3j2");
    dados(img1j2,img2j2,img3j2);
    pj2 += calcularPuntaje(dado1,dado2,dado3);
    document.getElementById("puntaje2").innerText = pj2;
    btnj2.disabled = true;
    btnj1.disabled = false;
    if(contador == rondas){
        finDelJuego();
        document.querySelector('.panel-2').style.display = 'block';
        document.getElementById("btncomenzar").disabled = true;
        btnj1.disabled = true;
        btnj2.disabled = true;
            let  resultado = document.getElementById("rj");
                if(pj1 > pj2){
                    rj.innerText = "GANADOR: "+ document.getElementById("nj1").innerText
                } 
                    else if(pj1 < pj2){
                        rj.innerText = "GANADOR: "+ document.getElementById("nj2").innerText;
                    }        
                        else{
                            rj.innerText = "EMPATE";
                        }
    } else {
        contador++;
    }
})
//Mostramos los nombres de los jugadores en cada uno de los paneles correspondientes
document.getElementById("btncomenzar").addEventListener("click", () => {
    //La popiedad value devuelve el valor de objeto HTML
    //La propiedad disabled activa/desactiva un elemento HTML
    document.getElementById("nj1").innerText = document.getElementById("j1").value
    document.getElementById("nj2").innerText= document.getElementById("j2").value
    document.getElementById("btncomenzar").disabled = true;
    btnj1.disabled = false;
    rondas = parseInt(document.getElementById("rondas").value);
})
document.getElementById("btns").addEventListener("click", () => {
dado1 = 0, dado2 = 0, dado3 = 0, pj1 = 0, pj2 = 0, rondas = 0, contador = 1;
    document.getElementById("puntaje1").innerText = "0";
    document.getElementById("puntaje2").innerText = "0";
    
    document.getElementById('img1j1').src = "imagenes/cara.png";
    document.getElementById('img2j1').src = "imagenes/cara.png";
    document.getElementById('img3j1').src = "imagenes/cara.png";
    document.getElementById('img1j2').src = "imagenes/cara.png";
    document.getElementById('img2j2').src = "imagenes/cara.png";
    document.getElementById('img3j2').src = "imagenes/cara.png";
    
    document.getElementById("j1").value = "";
    document.getElementById("j2").value = "";
    document.getElementById("rondas").value = "";
    document.getElementById("nj1").innerText = "";
    document.getElementById("nj2").innerText = "";
    document.getElementById("rj").innerText = "";
    
    document.querySelector('.panel-2').style.display = 'none';
    
    document.getElementById("btncomenzar").disabled = false;
    btnj1.disabled = true;
    btnj2.disabled = true;
})
document.getElementById("btnn").addEventListener("click", () => {
    alert("Gracias por jugar Triple Fortuna");
})