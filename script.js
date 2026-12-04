
const intro = document.getElementById("intro");
const sobre = document.getElementById("sobre");
const abrirCarta = document.getElementById("abrirCarta");
const pagina = document.getElementById("pagina");

const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const respuesta = document.getElementById("respuesta");

const contenedorCorazones = document.getElementById("corazones");

let intentos = 0;
let noDesaparecido = false;

const maxIntentos = 14;

// ABRIR LA CARTA

abrirCarta.addEventListener("click", () => {
    sobre.classList.add("abierto");

    document.getElementById("instruccion").textContent =
        "Con mucho cariño para ti... 💗";

    abrirCarta.disabled = true;

    setTimeout(() => {
        intro.classList.add("ocultar");
        pagina.classList.add("mostrar");
    }, 1400);
});

// CREAR LLUVIA DE CORAZONES

function crearCorazon() {
    const simbolos = ["❤️", "💕", "💗", "💖", "💘", "💞"];

    const corazon = document.createElement("span");
    corazon.className = "corazon-lluvia";

    corazon.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (16 + Math.random() * 25) + "px";
    corazon.style.animationDuration = (5 + Math.random() * 6) + "s";

    contenedorCorazones.appendChild(corazon);

    setTimeout(() => corazon.remove(), 12000);
}

// GLOBITOS DE CORAZÓN

function crearGlobo() {
    const globo = document.createElement("span");

    globo.className = "globo-corazon";
    globo.textContent = ["💗", "💖", "❤️", "💕"][
        Math.floor(Math.random() * 4)
    ];

    globo.style.left = Math.random() * 100 + "vw";
    globo.style.fontSize = (35 + Math.random() * 30) + "px";
    globo.style.animationDuration = (9 + Math.random() * 6) + "s";

    contenedorCorazones.appendChild(globo);

    setTimeout(() => globo.remove(), 16000);
}

setInterval(crearCorazon, 350);
setInterval(crearGlobo, 1400);

// BOTÓN NO: ESCAPA Y SE ENCOGE

function moverNo() {
    if (noDesaparecido) return;

    intentos++;

    // El NO se va a otra posición de la pantalla.
    btnNo.style.position = "fixed";

    const ancho = btnNo.offsetWidth;
    const alto = btnNo.offsetHeight;

    const margen = 25;

    const maxX = Math.max(margen, window.innerWidth - ancho - margen);
    const maxY = Math.max(margen, window.innerHeight - alto - margen);

    const nuevaX = margen + Math.random() * (maxX - margen);
    const nuevaY = margen + Math.random() * (maxY - margen);

    btnNo.style.left = nuevaX + "px";
    btnNo.style.top = nuevaY + "px";

    // El NO se hace cada vez más pequeño.
    const escalaNo = Math.max(0.04, 1 - intentos * 0.07);

    btnNo.style.transform = `scale(${escalaNo})`;

    // El SÍ crece progresivamente.
    const escalaSi = 1 + intentos * 0.22;

    btnSi.style.transform = `scale(${escalaSi})`;

    // Después de varios intentos, el NO desaparece.
    if (intentos >= maxIntentos) {
        noDesaparecido = true;

        btnNo.style.opacity = "0";
        btnNo.style.pointerEvents = "none";

        setTimeout(() => {
            btnNo.style.display = "none";
            btnSi.style.transform = "scale(4.2)";
        }, 350);
    }
}

// En computadora: escapar al acercar el ratón.
btnNo.addEventListener("pointerenter", moverNo);

// En celular: escapar al intentar tocarlo.
btnNo.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType === "touch") {
        evento.preventDefault();
        moverNo();
    }
});

// RESPUESTA SÍ

btnSi.addEventListener("click", () => {
    btnSi.disabled = true;
    btnNo.disabled = true;

    respuesta.hidden = false;

    respuesta.textContent =
        "¡¡¡Qué felicidad!!! 💗💕 Me encantará compartir ese momento contigo. Entonces coordinemos nuestra cita del lunes. ❤️";

    crearLluviaFinal();
});

// CELEBRACIÓN FINAL

function crearLluviaFinal() {
    for (let i = 0; i < 70; i++) {
        setTimeout(() => {
            crearCorazon();
        }, i * 80);
    }

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            crearGlobo();
        }, i * 250);
    }
}
