const imagenesBase = [
    "bugs.jpg",
    "coyote.jpg",
    "elmer.jpg",
    "gallo.jpg",
    "lucas.jpg",
    "sam.jpg",
    "speedy.jpg",
    "taz.jpg"
];

const tablero = document.getElementById("tablero");
const tiempoTexto = document.getElementById("tiempo");
const botonReiniciar = document.getElementById("reiniciar");

let tiempoIntervalo;
let tiempo;
let primera;
let segunda;
let bloqueo;
let parejas;

// ---------- INICIAR JUEGO ----------
function iniciarJuego(){

    tablero.innerHTML = "";

    tiempo = 0;
    tiempoTexto.textContent = tiempo;

    primera = null;
    segunda = null;
    bloqueo = false;
    parejas = 0;

    clearInterval(tiempoIntervalo);

    tiempoIntervalo = setInterval(()=>{
        tiempo++;
        tiempoTexto.textContent = tiempo;
    },1000);

    let cartas = [...imagenesBase, ...imagenesBase];
    cartas.sort(()=>Math.random()-0.5);

    cartas.forEach((img)=>{

        const carta = document.createElement("div");
        carta.classList.add("carta");
        carta.dataset.imagen = img;

        carta.addEventListener("click",()=>{

            if(bloqueo || carta.classList.contains("abierta")) return;

            const imagen = document.createElement("img");
            imagen.src = "./img/" + img;

            carta.appendChild(imagen);
            carta.classList.add("abierta");

            if(!primera){
                primera = carta;
            }else{
                segunda = carta;
                bloqueo = true;

                if(primera.dataset.imagen === segunda.dataset.imagen){

                    parejas++;
                    resetTurno();

                    if(parejas === imagenesBase.length){
                        clearInterval(tiempoIntervalo); // ⏸ pausa tiempo
                        setTimeout(()=>{
                            alert("🎉 Ganaste en " + tiempo + " segundos");
                        },400);
                    }

                }else{
                    setTimeout(()=>{
                        primera.innerHTML="";
                        segunda.innerHTML="";
                        primera.classList.remove("abierta");
                        segunda.classList.remove("abierta");
                        resetTurno();
                    },800);
                }
            }
        });

        tablero.appendChild(carta);
    });
}

function resetTurno(){
    primera = null;
    segunda = null;
    bloqueo = false;
}

// botón reiniciar
botonReiniciar.addEventListener("click", iniciarJuego);

// iniciar al cargar
iniciarJuego();