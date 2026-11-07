let seleccionado = "";
let mascotaAleatoria = "";
let ataqueJugador = "";
let ataqueMascotaEnemigo = "";
let vidasMascota = 3;
let vidasEnemigo = 3;
let rCombate = "";

function seleccionarMascotaJugador() {
     seleccionado = document.querySelector("input[name=mascota]:checked");
    if (seleccionado == null) {
        alert("Selecciona una mascota");
        return;
    } else {
        document.getElementById("nombre-mascota").innerHTML = seleccionado.id;
        document.getElementById("vidas-mascota").innerHTML = vidasMascota;
        seleccionarMascotaEnemigo();
    }
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function seleccionarMascotaEnemigo() {
    let minimo = 1;
    let maximo = 6;
    let pc = aleatorio(minimo, maximo);
    if (pc == 1) {
        mascotaAleatoria = "Hipodoge";
    } else if (pc == 2) {
        mascotaAleatoria = "Capipepo";
    }else if (pc == 3) {
        mascotaAleatoria = "Ratigueya";
    }else if (pc == 4) {
        mascotaAleatoria = "Langostelvis";
    }else if (pc == 5) {
        mascotaAleatoria = "Tucapalma";
    }else if (pc == 6) {
        mascotaAleatoria = "Pydos";
    }
    document.getElementById("nombre-enemigo").innerHTML = mascotaAleatoria;
    document.getElementById("vidas-enemigo").innerHTML = vidasEnemigo;
}

function crearMensaje (){
    let parrafo = document.createElement('p');
    if (vidasMascota == 0 || vidasEnemigo == 0) {
        if (vidasMascota == 0) {
            parrafo.innerHTML = "Tu mascota atacó con " + ataqueJugador + ", la mascota del enemigo atacó con " + ataqueMascotaEnemigo + " - " + rCombate + " - Perdiste el juego";
        }else if (vidasEnemigo == 0) {
            parrafo.innerHTML = "Tu mascota atacó con " + ataqueJugador + ", la mascota del enemigo atacó con " + ataqueMascotaEnemigo + " - " + rCombate + " - Ganaste el juego";
        }
    }else {
        parrafo.innerHTML = "Tu mascota atacó con " + ataqueJugador + ", la mascota del enemigo atacó con " + ataqueMascotaEnemigo + " - " + rCombate;
    }
    document.getElementById("mensajes").appendChild(parrafo);
}

function ataqueFuego() {
    if (seleccionado.id == null || seleccionado.id == "") {
        alert("Selecciona una mascota");
        return;
    }else if (vidasMascota == 0 || vidasEnemigo == 0){
        alert("El juego ha terminado, reinicia para jugar de nuevo");
        return;
    }else if (seleccionado.id == "Ratigueya" || seleccionado.id == "Langostelvis" || seleccionado.id == "Pydos") {
        ataqueJugador = "FUEGO";
        ataqueEnemigo();
        combate();
    }else {
        alert("Tu mascota no puede atacar con fuego");
    }
}

function ataqueAgua() {
    if (seleccionado.id == null || seleccionado.id == "") {
        alert("Selecciona una mascota");
        return;
    }else if (vidasMascota == 0 || vidasEnemigo == 0){
        alert("El juego ha terminado, reinicia para jugar de nuevo");
        return;
    }else if (seleccionado.id == "Hipodoge" || seleccionado.id == "Langostelvis" || seleccionado.id == "Tucapalma") {
        ataqueJugador = "AGUA";
        ataqueEnemigo();
        combate();
    }else {
        alert("Tu mascota no puede atacar con Agua");
    }
}

function ataqueTierra() {
    if (seleccionado.id == null || seleccionado.id == "" ) {
        alert("Selecciona una mascota");
        return;
    }else if (vidasMascota == 0 || vidasEnemigo == 0){
        alert("El juego ha terminado, reinicia para jugar de nuevo");
        return;
    }else if (seleccionado.id == "Capipepo" || seleccionado.id == "Tucapalma" || seleccionado.id == "Pydos") {
        ataqueJugador = "TIERRA";
        ataqueEnemigo();
        combate();
    }else {
        alert("Tu mascota no puede atacar con Tierra");
    }
}

function ataqueEnemigo() {
    let attack = aleatorio(1, 2);
    if (mascotaAleatoria == "Hipodoge") {
        ataqueMascotaEnemigo = "AGUA";
    } else if (mascotaAleatoria == "Capipepo") {
        ataqueMascotaEnemigo = "TIERRA";
    } else if (mascotaAleatoria == "Ratigueya") {
        ataqueMascotaEnemigo = "FUEGO";
    }else if (mascotaAleatoria == "Langostelvis") {
        if (attack == 1) {
            ataqueMascotaEnemigo = "FUEGO";
        }else {
            ataqueMascotaEnemigo = "AGUA";
        }
    }else if (mascotaAleatoria == "Tucapalma") {
        if (attack == 1) {
            ataqueMascotaEnemigo = "AGUA";
        }else {
            ataqueMascotaEnemigo = "TIERRA";
        }
    }else if (mascotaAleatoria == "Pydos") {
        if (attack == 1) {
            ataqueMascotaEnemigo = "FUEGO";
        }else {
            ataqueMascotaEnemigo = "TIERRA";
        }
    }
}

function combate() {
    if (ataqueJugador == ataqueMascotaEnemigo) {
       rCombate = "empate";
    } else if (ataqueJugador == "FUEGO" && ataqueMascotaEnemigo == "TIERRA") {
        rCombate = "perdió 1 vida";
        --vidasEnemigo;
        document.getElementById("vidas-enemigo").innerHTML = vidasEnemigo;
    } else if (ataqueJugador == "AGUA" && ataqueMascotaEnemigo == "FUEGO") {
        rCombate = "perdió 1 vida";
        --vidasEnemigo;
        document.getElementById("vidas-enemigo").innerHTML = vidasEnemigo;
    } else if (ataqueJugador == "TIERRA" && ataqueMascotaEnemigo == "AGUA") {
        rCombate = "perdió 1 vida";
        --vidasEnemigo;
        document.getElementById("vidas-enemigo").innerHTML = vidasEnemigo;
    } else {
        rCombate = "perdiste 1 vida";
        --vidasMascota;
        document.getElementById("vidas-mascota").innerHTML = vidasMascota;
    }
    crearMensaje();
}

let btnSelecmascota = document.getElementById("btnSelecMascota");
btnSelecmascota.addEventListener("click", seleccionarMascotaJugador);

let btnFuego = document.getElementById("btnAttackFire");
btnFuego.addEventListener("click", ataqueFuego);
let btnAgua = document.getElementById("btnAttackWater");
btnAgua.addEventListener("click", ataqueAgua);
let btnTierra = document.getElementById("btnAttackEarth");
btnTierra.addEventListener("click", ataqueTierra);