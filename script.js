let segundosTotales = 60 * 25;
const botonStart = document.querySelector("#start-button");
const clock = document.querySelector("#timer");
const botonReset = document.querySelector("#reset-button");

let minutos = clock.innerText.slice(0, 2);
let segundos = clock.innerText.slice(3, 5);

let intervalo = null;
let enEjecucion = false;

function actualizarPantalla() {
    let min = Math.floor(segundosTotales / 60);
    let seg = segundosTotales % 60;

    if (seg < 10) {
        seg = "0" + seg;
    }

    clock.innerText = min + ":" + seg;
}

botonStart.addEventListener("click", function() {
    if (enEjecucion) {
        clearInterval(intervalo);
        botonStart.innerText = "start";
        enEjecucion = false;
    } else {
        botonStart.innerText = "pause";
        enEjecucion = true;

        intervalo = setInterval(function() {
            if (segundosTotales > 0) {
                segundosTotales--;
                actualizarPantalla();
            } else {
                clearInterval(intervalo);
                botonStart.innerText = "fin";
                enEjecucion = false;
            }
        }, 1000);
    }
});

botonReset.addEventListener("click", function() {
    clearInterval(intervalo);
    segundosTotales = 60 * 25;
    enEjecucion = false;
    botonStart.innerText = "start";
    actualizarPantalla();
});