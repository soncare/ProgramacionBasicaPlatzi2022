const VIDAS_INICIALES = 3;

const MASCOTAS = {
    Hipodoge: { tipos: ['AGUA'], imagen: 'img/hipopotamo.png' },
    Capipepo: { tipos: ['TIERRA'], imagen: 'img/carpincho.png' },
    Ratigueya: { tipos: ['FUEGO'], imagen: 'img/zarigueya.png' },
    Langostelvis: { tipos: ['FUEGO', 'AGUA'], imagen: 'img/langosta.png' },
    Tucapalma: { tipos: ['AGUA', 'TIERRA'], imagen: 'img/foca.png' },
    Pydos: { tipos: ['TIERRA', 'FUEGO'], imagen: 'img/zorro.png' }
};

const ATAQUES = {
    FUEGO: { nombre: 'Fuego', emoji: '🔥', venceA: 'TIERRA' },
    AGUA: { nombre: 'Agua', emoji: '🌊', venceA: 'FUEGO' },
    TIERRA: { nombre: 'Tierra', emoji: '🌱', venceA: 'AGUA' }
};

const estado = {
    jugador: '',
    enemigo: '',
    vidasJugador: VIDAS_INICIALES,
    vidasEnemigo: VIDAS_INICIALES,
    ronda: 1,
    terminado: false
};

const pantallaSeleccion = document.getElementById('pantalla-seleccion');
const pantallaBatalla = document.getElementById('pantalla-batalla');
const avisoSeleccion = document.getElementById('aviso-seleccion');
const avisoAtaque = document.getElementById('aviso-ataque');
const mensajesLista = document.getElementById('mensajes-lista');
const resultado = document.getElementById('resultado');
const botonesAtaque = [
    document.getElementById('btnAttackFire'),
    document.getElementById('btnAttackWater'),
    document.getElementById('btnAttackEarth')
];

function aleatorio(maximo) {
    return Math.floor(Math.random() * maximo);
}

function mostrarPantalla(nombre) {
    pantallaSeleccion.hidden = nombre !== 'seleccion';
    pantallaBatalla.hidden = nombre !== 'batalla';
}

function mostrarAviso(elemento, texto) {
    elemento.textContent = texto;
    elemento.hidden = false;
}

function ocultarAviso(elemento) {
    elemento.hidden = true;
    elemento.textContent = '';
}

function elegirEnemigo() {
    const nombres = Object.keys(MASCOTAS);
    return nombres[aleatorio(nombres.length)];
}

function elegirAtaqueEnemigo() {
    const tipos = MASCOTAS[estado.enemigo].tipos;
    return tipos[aleatorio(tipos.length)];
}

function pintarTipos(contenedor, nombreMascota) {
    contenedor.innerHTML = '';
    MASCOTAS[nombreMascota].tipos.forEach(tipo => {
        const chip = document.createElement('span');
        chip.className = `chip chip-${tipo.toLowerCase()}`;
        chip.textContent = `${ATAQUES[tipo].emoji} ${ATAQUES[tipo].nombre}`;
        contenedor.appendChild(chip);
    });
}

function actualizarVidas(lado) {
    const vidas = lado === 'jugador' ? estado.vidasJugador : estado.vidasEnemigo;
    const barra = document.getElementById(`barra-${lado}`);

    barra.querySelector('.relleno').style.width = `${(vidas / VIDAS_INICIALES) * 100}%`;
    barra.classList.toggle('baja', vidas <= 1);
    barra.setAttribute('aria-valuenow', String(vidas));
    document.getElementById(`vidas-${lado}`).textContent = `${vidas}/${VIDAS_INICIALES}`;
}

function prepararCombate() {
    estado.vidasJugador = VIDAS_INICIALES;
    estado.vidasEnemigo = VIDAS_INICIALES;
    estado.ronda = 1;
    estado.terminado = false;

    mensajesLista.innerHTML = '<li class="log-vacio">Todavía no hay ataques. ¡Haz tu primer movimiento!</li>';
    resultado.hidden = true;
    resultado.classList.remove('derrota');
    ocultarAviso(avisoAtaque);
    botonesAtaque.forEach(boton => { boton.disabled = false; });

    ['jugador', 'enemigo'].forEach(lado => {
        const nombre = lado === 'jugador' ? estado.jugador : estado.enemigo;
        const imagen = document.getElementById(`img-${lado}`);
        imagen.src = MASCOTAS[nombre].imagen;
        imagen.alt = lado === 'jugador' ? `Tu mascota ${nombre}` : `Mascota enemiga ${nombre}`;
        document.getElementById(`nombre-${lado}`).textContent = nombre;
        pintarTipos(document.getElementById(`tipos-${lado}`), nombre);
        actualizarVidas(lado);
    });

    document.getElementById('numero-ronda').textContent = String(estado.ronda);
}

function seleccionarMascotaJugador() {
    const seleccionada = document.querySelector('input[name="mascota"]:checked');

    if (!seleccionada) {
        mostrarAviso(avisoSeleccion, '¡Elige una mascota antes de continuar!');
        return;
    }

    ocultarAviso(avisoSeleccion);
    estado.jugador = seleccionada.value;
    estado.enemigo = elegirEnemigo();
    prepararCombate();
    mostrarPantalla('batalla');
    botonesAtaque[0].focus();
}

function mostrarDano(idCombatiente) {
    const dano = document.createElement('span');
    dano.className = 'dano-flotante';
    dano.textContent = '−1 ❤';
    dano.setAttribute('aria-hidden', 'true');
    document.getElementById(idCombatiente).appendChild(dano);
    dano.addEventListener('animationend', () => dano.remove(), { once: true });
}

function animarAtaque(desenlace) {
    const imgJugador = document.getElementById('img-jugador');
    const imgEnemigo = document.getElementById('img-enemigo');

    if (desenlace === 'empate') {
        imgJugador.classList.add('atacando-derecha');
        imgEnemigo.classList.add('atacando-izquierda');
    } else if (desenlace === 'jugador') {
        imgJugador.classList.add('atacando-derecha');
        imgEnemigo.classList.add('recibiendo-dano');
        mostrarDano('combatiente-enemigo');
    } else {
        imgEnemigo.classList.add('atacando-izquierda');
        imgJugador.classList.add('recibiendo-dano');
        mostrarDano('combatiente-jugador');
    }

    window.setTimeout(() => {
        [imgJugador, imgEnemigo].forEach(img => {
            img.classList.remove('atacando-derecha', 'atacando-izquierda', 'recibiendo-dano');
        });
    }, 600);
}

function agregarMensaje(desenlace, ataqueJugador, ataqueEnemigo) {
    const textos = {
        empate: 'Empate',
        jugador: 'Le quitaste 1 vida',
        enemigo: 'Perdiste 1 vida'
    };
    const item = document.createElement('li');
    item.className = `entrada-log log-${desenlace}`;
    item.innerHTML = `
        <span class="turno">R${estado.ronda}</span>
        <span class="jugada">
            <span>${ATAQUES[ataqueJugador].emoji} ${ATAQUES[ataqueJugador].nombre}</span>
            <span class="contra">vs</span>
            <span>${ATAQUES[ataqueEnemigo].emoji} ${ATAQUES[ataqueEnemigo].nombre}</span>
        </span>
        <span class="resultado-log">${textos[desenlace]}</span>`;

    mensajesLista.appendChild(item);
    mensajesLista.scrollTop = mensajesLista.scrollHeight;
}

function terminarJuego() {
    const gano = estado.vidasEnemigo === 0;
    estado.terminado = true;

    resultado.hidden = false;
    resultado.classList.toggle('derrota', !gano);
    document.getElementById('resultado-emoji').textContent = gano ? '🏆' : '💀';
    document.getElementById('resultado-titulo').textContent = gano ? '¡Ganaste!' : 'Perdiste';
    document.getElementById('resultado-detalle').textContent = gano
        ? `${estado.jugador} derrotó a ${estado.enemigo} en ${estado.ronda} ${estado.ronda === 1 ? 'ronda' : 'rondas'}.`
        : `${estado.enemigo} derrotó a ${estado.jugador}. ¡Inténtalo de nuevo!`;

    botonesAtaque.forEach(boton => { boton.disabled = true; });
    document.getElementById('btnRestart').focus();
}

function atacar(tipo) {
    if (estado.terminado) {
        return;
    }

    if (!MASCOTAS[estado.jugador].tipos.includes(tipo)) {
        mostrarAviso(avisoAtaque, `${estado.jugador} no puede atacar con ${ATAQUES[tipo].nombre.toLowerCase()}.`);
        return;
    }

    ocultarAviso(avisoAtaque);
    const ataqueEnemigo = elegirAtaqueEnemigo();

    let desenlace;
    if (tipo === ataqueEnemigo) {
        desenlace = 'empate';
    } else if (ATAQUES[tipo].venceA === ataqueEnemigo) {
        desenlace = 'jugador';
        estado.vidasEnemigo -= 1;
    } else {
        desenlace = 'enemigo';
        estado.vidasJugador -= 1;
    }

    actualizarVidas('jugador');
    actualizarVidas('enemigo');
    animarAtaque(desenlace);
    agregarMensaje(desenlace, tipo, ataqueEnemigo);

    if (estado.vidasEnemigo === 0 || estado.vidasJugador === 0) {
        terminarJuego();
        return;
    }

    estado.ronda += 1;
    document.getElementById('numero-ronda').textContent = String(estado.ronda);
}

function reiniciarJuego() {
    document.querySelectorAll('input[name="mascota"]').forEach(input => { input.checked = false; });
    ocultarAviso(avisoSeleccion);
    estado.jugador = '';
    estado.enemigo = '';
    mostrarPantalla('seleccion');
    document.getElementById('Hipodoge').focus();
}

document.getElementById('btnSelecMascota').addEventListener('click', seleccionarMascotaJugador);
botonesAtaque.forEach(boton => {
    boton.addEventListener('click', () => atacar(boton.dataset.tipo));
});
document.getElementById('btnRestart').addEventListener('click', reiniciarJuego);
