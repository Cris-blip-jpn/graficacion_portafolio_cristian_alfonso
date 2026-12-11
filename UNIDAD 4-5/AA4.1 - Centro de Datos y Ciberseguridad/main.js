import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// DATOS DEL PROYECTO
// ==========================================
console.log("%c========================================", "color: #00aaff; font-weight: bold;");
console.log("%c  CENTRO DE DATOS Y CIBERSEGURIDAD", "color: #00ff88; font-size: 16px; font-weight: bold;");
console.log("%c========================================", "color: #00aaff; font-weight: bold;");
console.log("%cNombre del Alumno: Cristian Eliseo Alfonso Ek", "color: #ffffff;");
console.log("%cProyecto: Centro de Datos y Ciberseguridad", "color: #66ccff;");
console.log("%cMateria: Gráficación", "color: #ffffff;");
console.log("%cCarrera: Ingeniería en Sistemas Computacionales", "color: #ffffff;");
console.log("%c========================================", "color: #00aaff; font-weight: bold;");

// 1. Creamos lienzo
const canvas = document.getElementById('canvas');

// 2. Creamos nuestra ESCENA
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x0a0a1a);

// 3. Creamos la CÁMARA
const camara = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camara.position.set(12, 10, 18);

// 4. Creamos el RENDERIZADOR
const renderizador = new THREE.WebGLRenderer({ canvas, antialias: true });
renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.setPixelRatio(window.devicePixelRatio);

// 5. Controles
const controles = new OrbitControls(camara, renderizador.domElement);
controles.enableDamping = true;

// 6. LUCES
const luzAmbiental = new THREE.AmbientLight(0xffffff, 0.35);
escena.add(luzAmbiental);

const luzPrincipal = new THREE.DirectionalLight(0xffffff, 0.9);
luzPrincipal.position.set(15, 25, 15);
escena.add(luzPrincipal);

const luzAzul = new THREE.PointLight(0x0088ff, 0.4, 15);
luzAzul.position.set(0, 8, 0);
escena.add(luzAzul);

// 7. SUELO
const sueloGeo = new THREE.PlaneGeometry(50, 50);
const sueloMat = new THREE.MeshStandardMaterial({ color: 0x1c1c2e });
const suelo = new THREE.Mesh(sueloGeo, sueloMat);
suelo.rotation.x = -Math.PI / 2;
escena.add(suelo);

// ==========================================
//  ZONA DE SERVIDORES
// ==========================================

function crearEstante(posicionX, posicionZ) {
    const grupoEstante = new THREE.Group();
    
    const posteGeo = new THREE.BoxGeometry(0.3, 4, 0.3);
    const posteMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.8 });
    
    const posteIzq = new THREE.Mesh(posteGeo, posteMat);
    posteIzq.position.set(-1.8, 2, 0);
    grupoEstante.add(posteIzq);
    
    const posteDer = new THREE.Mesh(posteGeo, posteMat);
    posteDer.position.set(1.8, 2, 0);
    grupoEstante.add(posteDer);
    
    const nivelGeo = new THREE.BoxGeometry(4.5, 0.1, 1.2);
    const nivelMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.6 });
    
    for (let i = 0; i < 4; i++) {
        const nivel = new THREE.Mesh(nivelGeo, nivelMat);
        nivel.position.set(0, i * 1.1 + 0.5, 0);
        grupoEstante.add(nivel);
    }
    
    grupoEstante.position.set(posicionX, 0, posicionZ);
    return grupoEstante;
}

function crearServidor(posicionY, colorLuz = 0x00ff00) {
    const servidor = new THREE.Group();
    
    const cuerpoGeo = new THREE.BoxGeometry(1.8, 0.8, 0.9);
    const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.4 });
    const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
    servidor.add(cuerpo);
    
    const panelGeo = new THREE.BoxGeometry(1.7, 0.6, 0.05);
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x252540 });
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.position.z = 0.48;
    servidor.add(panel);
    
    const luzGeo = new THREE.SphereGeometry(0.06);
    const luzMat = new THREE.MeshBasicMaterial({ color: colorLuz });
    const luz = new THREE.Mesh(luzGeo, luzMat);
    luz.position.set(-0.7, 0.25, 0.55);
    servidor.add(luz);
    
    servidor.userData.luz = luz;
    servidor.position.y = posicionY;
    
    return servidor;
}

const estante1 = crearEstante(-7, 2);
const estante2 = crearEstante(-3, 2);
const estante3 = crearEstante(3, 2);
const estante4 = crearEstante(7, 2);

escena.add(estante1, estante2, estante3, estante4);

const servidores = [];

[-7, -3, 3, 7].forEach((x, indice) => {
    const colores = [0x00ff88, 0x00aaff, 0xffaa00, 0xff4466];
    for (let nivel = 0; nivel < 4; nivel++) {
        const servidor = crearServidor(nivel * 1.1 + 0.9, colores[indice]);
        servidor.position.x = x;
        servidor.position.z = 2;
        servidores.push(servidor);
        escena.add(servidor);
    }
});

// ==========================================
//  NUBE — Almacenamiento en la Nube
// ==========================================
const particulasNube = [];
const geometriaParticula = new THREE.SphereGeometry(0.15, 8, 8);
const materialParticula = new THREE.MeshBasicMaterial({
    color: 0x66ccff,
    transparent: true,
    opacity: 0.6
});

for (let i = 0; i < 60; i++) {
    const particula = new THREE.Mesh(geometriaParticula, materialParticula.clone());
    particula.position.set(
        (Math.random() - 0.5) * 10,
        9 + Math.random() * 2,
        (Math.random() - 0.5) * 6
    );
    particula.userData.velocidad = 0.5 + Math.random() * 0.5;
    particula.userData.desplazamiento = Math.random() * Math.PI * 2;
    particulasNube.push(particula);
    escena.add(particula);
}

// Líneas que conectan servidores con la nube
function crearConexionNube(posicionX, posicionZ) {
    const puntos = [];
    puntos.push(new THREE.Vector3(posicionX, 4, posicionZ));
    puntos.push(new THREE.Vector3(0, 9, 0));
    
    const geoLinea = new THREE.BufferGeometry().setFromPoints(puntos);
    const matLinea = new THREE.LineBasicMaterial({
        color: 0x66ccff,
        transparent: true,
        opacity: 0.35
    });
    const linea = new THREE.Line(geoLinea, matLinea);
    return linea;
}

[-7, -3, 3, 7].forEach(x => {
    const lineaNube = crearConexionNube(x, 2);
    escena.add(lineaNube);
});

// ==========================================
// 📡 SWITCHES Y ROUTERS — Infraestructura de Red
// ==========================================
function crearRouter(posicionX, posicionZ) {
    const router = new THREE.Group();
    
    const cuerpoGeo = new THREE.BoxGeometry(2, 0.6, 1.2);
    const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0x222233, metalness: 0.5 });
    const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
    router.add(cuerpo);
    
    for (let i = 0; i < 4; i++) {
        const antenaGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);
        const antenaMat = new THREE.MeshStandardMaterial({ color: 0x555577 });
        const antena = new THREE.Mesh(antenaGeo, antenaMat);
        antena.rotation.z = Math.PI / 6;
        antena.position.set(-0.7 + i * 0.45, 0.5, 0.5);
        router.add(antena);
    }
    
    for (let i = 0; i < 6; i++) {
        const luzPuertoGeo = new THREE.BoxGeometry(0.12, 0.08, 0.05);
        const luzPuertoMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const luzPuerto = new THREE.Mesh(luzPuertoGeo, luzPuertoMat);
        luzPuerto.position.set(-0.6 + i * 0.22, 0.15, 0.61);
        luzPuerto.userData.encendido = true;
        luzPuerto.userData.frecuencia = 0.8 + Math.random() * 0.4;
        router.add(luzPuerto);
    }
    
    router.position.set(posicionX, 0.3, posicionZ);
    return router;
}

const router1 = crearRouter(-12, 0);
const router2 = crearRouter(12, 0);
escena.add(router1, router2);

// ==========================================
//  FIREWALL — Barrera de Protección
// ==========================================
function crearFirewall(posicionX, posicionZ, ancho) {
    const firewall = new THREE.Group();
    
    const barreraGeo = new THREE.BoxGeometry(ancho, 4, 0.3);
    const barreraMat = new THREE.MeshBasicMaterial({
        color: 0xff4444,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide
    });
    const barrera = new THREE.Mesh(barreraGeo, barreraMat);
    barrera.position.y = 2;
    firewall.add(barrera);
    
    const bordeGeo = new THREE.BoxGeometry(ancho + 0.2, 0.15, 0.32);
    const bordeMat = new THREE.MeshStandardMaterial({ color: 0xff2222, emissive: 0x440000 });
    const bordeSup = new THREE.Mesh(bordeGeo, bordeMat);
    bordeSup.position.set(0, 4.05, 0);
    firewall.add(bordeSup);
    
    const bordeInf = new THREE.Mesh(bordeGeo, bordeMat);
    bordeInf.position.set(0, -0.05, 0);
    firewall.add(bordeInf);
    
    firewall.position.set(posicionX, 0, posicionZ);
    return firewall;
}

const firewallEntrada = crearFirewall(0, -8, 14);
escena.add(firewallEntrada);

// ==========================================
//  SISTEMA DE RESPALDO Y COPIAS DE SEGURIDAD
// ==========================================
function crearUnidadRespaldo(posicionX, posicionZ, color) {
    const unidad = new THREE.Group();
    
    const cajaGeo = new THREE.BoxGeometry(1.5, 1, 1);
    const cajaMat = new THREE.MeshStandardMaterial({ color: color, metalness: 0.6 });
    const caja = new THREE.Mesh(cajaGeo, cajaMat);
    unidad.add(caja);
    
    const etiquetaGeo = new THREE.BoxGeometry(1.2, 0.6, 0.06);
    const etiquetaMat = new THREE.MeshStandardMaterial({ color: 0x111122 });
    const etiqueta = new THREE.Mesh(etiquetaGeo, etiquetaMat);
    etiqueta.position.z = 0.53;
    unidad.add(etiqueta);
    
    const luzActGeo = new THREE.SphereGeometry(0.08);
    const luzActMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const luzAct = new THREE.Mesh(luzActGeo, luzActMat);
    luzAct.position.set(-0.5, 0.35, 0.55);
    unidad.add(luzAct);
    
    unidad.position.set(posicionX, 0.5, posicionZ);
    unidad.userData.luz = luzAct;
    return unidad;
}

const respaldo1 = crearUnidadRespaldo(-15, -15, 0x225544);
const respaldo2 = crearUnidadRespaldo(-13, -15, 0x444466);
const respaldo3 = crearUnidadRespaldo(-11, -15, 0x554422);
escena.add(respaldo1, respaldo2, respaldo3);

// ==========================================
// 📦 DISPOSITIVOS DE USUARIO — Conexión Externa
// ==========================================
function crearDispositivo(posicionX, posicionZ, tipo) {
    const dispositivo = new THREE.Group();
    
    if (tipo === 'laptop') {
        const baseGeo = new THREE.BoxGeometry(1.2, 0.08, 0.8);
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x333344 });
        const base = new THREE.Mesh(baseGeo, baseMat);
        dispositivo.add(base);
        
        const pantallaGeo = new THREE.BoxGeometry(1.1, 0.7, 0.04);
        const pantallaMat = new THREE.MeshStandardMaterial({ color: 0x222233 });
        const pantalla = new THREE.Mesh(pantallaGeo, pantallaMat);
        pantalla.position.set(0, 0.39, -0.38);
        pantalla.rotation.x = -Math.PI / 8;
        dispositivo.add(pantalla);
    } else if (tipo === 'celular') {
        const celGeo = new THREE.BoxGeometry(0.35, 0.7, 0.06);
        const celMat = new THREE.MeshStandardMaterial({ color: 0x222233 });
        const cel = new THREE.Mesh(celGeo, celMat);
        dispositivo.add(cel);
    }
    
    dispositivo.position.set(posicionX, 0.05, posicionZ);
    return dispositivo;
}

const laptop1 = crearDispositivo(14, -15, 'laptop');
const celular1 = crearDispositivo(17, -14, 'celular');
escena.add(laptop1, celular1);

// Conexión desde dispositivos hacia la nube
function crearConexionExterna(inicioX, inicioZ, finX, finZ) {
    const puntos = [];
    puntos.push(new THREE.Vector3(inicioX, 0.5, inicioZ));
    puntos.push(new THREE.Vector3((inicioX + finX) / 2, 7, (inicioZ + finZ) / 2));
    puntos.push(new THREE.Vector3(finX, 9, finZ));
    
    const geoCurva = new THREE.BufferGeometry().setFromPoints(puntos);
    const matCurva = new THREE.LineBasicMaterial({
        color: 0xffaa00,
        transparent: true,
        opacity: 0.3
    });
    const linea = new THREE.Line(geoCurva, matCurva);
    return linea;
}

const conexionLaptop = crearConexionExterna(14, -15, 0, 9);
const conexionCelular = crearConexionExterna(17, -14, 0, 9);
escena.add(conexionLaptop, conexionCelular);

// ==========================================
// ANIMACIÓN DE LUCES PARPADEANTES
// ==========================================
const reloj = new THREE.Clock();

// ==========================================
// PAREDES Y TECHO
// ==========================================

const paredGeo = new THREE.BoxGeometry(52, 7, 0.4);
const paredMat = new THREE.MeshStandardMaterial({ color: 0x1e1e2f, side: THREE.DoubleSide });

const paredAtras = new THREE.Mesh(paredGeo, paredMat);
paredAtras.position.set(0, 3.5, -24);
escena.add(paredAtras);

const paredIzqGeo = new THREE.BoxGeometry(0.4, 7, 52);
const paredIzq = new THREE.Mesh(paredIzqGeo, paredMat);
paredIzq.position.set(-26, 3.5, 0);
escena.add(paredIzq);

const paredDer = new THREE.Mesh(paredIzqGeo, paredMat);
paredDer.position.set(26, 3.5, 0);
escena.add(paredDer);

const techoGeo = new THREE.PlaneGeometry(52, 52);
const techoMat = new THREE.MeshStandardMaterial({ color: 0x16162a });
const techo = new THREE.Mesh(techoGeo, techoMat);
techo.rotation.x = Math.PI / 2;
techo.position.y = 7;
escena.add(techo);

// ==========================================
// PUERTAS DE ACCESO
// ==========================================
function crearPuerta(posicionX, posicionZ, ancho) {
    const puerta = new THREE.Group();
    
    const marcoGeo = new THREE.BoxGeometry(ancho + 0.4, 4.5, 0.15);
    const marcoMat = new THREE.MeshStandardMaterial({ color: 0x444455 });
    const marco = new THREE.Mesh(marcoGeo, marcoMat);
    puerta.add(marco);
    
    const puertaIzqGeo = new THREE.BoxGeometry(ancho / 2 - 0.1, 4.3, 0.08);
    const puertaMat = new THREE.MeshStandardMaterial({ color: 0x2a2a3c });
    const puertaIzq = new THREE.Mesh(puertaIzqGeo, puertaMat);
    puertaIzq.position.x = -ancho / 4 - 0.05;
    puerta.add(puertaIzq);
    
    const puertaDer = new THREE.Mesh(puertaIzqGeo, puertaMat);
    puertaDer.position.x = ancho / 4 + 0.05;
    puerta.add(puertaDer);
    
    puerta.position.set(posicionX, 2.25, posicionZ);
    return puerta;
}

const puertaEntrada = crearPuerta(0, 24, 3);
escena.add(puertaEntrada);

// ==========================================
// PANTALLAS INFORMATIVAS
// ==========================================

function crearPantalla(titulo, textoInfo, posicionX, posicionZ, rotacionY = 0) {
    const pantalla = new THREE.Group();
    
    const marcoGeo = new THREE.BoxGeometry(5, 3, 0.2);
    const marcoMat = new THREE.MeshStandardMaterial({ color: 0x333344 });
    const marco = new THREE.Mesh(marcoGeo, marcoMat);
    pantalla.add(marco);
    
    const pantallaGeo = new THREE.PlaneGeometry(4.5, 2.5);
    const pantallaMat = new THREE.MeshBasicMaterial({
        color: 0x001a33,
        transparent: true,
        opacity: 0.9
    });
    const pantallaPlana = new THREE.Mesh(pantallaGeo, pantallaMat);
    pantallaPlana.position.z = 0.11;
    pantalla.add(pantallaPlana);
    
    const luzPantalla = new THREE.PointLight(0x00aaff, 0.3, 8);
    luzPantalla.position.z = 0.5;
    pantalla.add(luzPantalla);
    
    pantalla.position.set(posicionX, 2.5, posicionZ);
    pantalla.rotation.y = rotacionY;
    
    return pantalla;
}

const pantalla1 = crearPantalla(
    "Zona de Servidores",
    "Almacenamiento y procesamiento de datos. Aquí vive la información de la organización.",
    0, -23.7
);
escena.add(pantalla1);

const pantalla2 = crearPantalla(
    "Red y Conectividad",
    "Routers y switches conectan dispositivos, servidores y la nube mediante conexiones seguras.",
    -25, 0, Math.PI / 2
);
escena.add(pantalla2);

const pantalla3 = crearPantalla(
    "Ciberseguridad y Protección",
    "Firewalls, copias de respaldo y monitoreo protegen la información contra amenazas y pérdida de datos.",
    25, 0, -Math.PI / 2
);
escena.add(pantalla3);

const pantalla4 = crearPantalla(
    " Almacenamiento en la Nube",
    "Servicios remotos que guardan, gestionan y respaldan datos desde cualquier lugar del mundo.",
    0, 23.7, Math.PI
);
escena.add(pantalla4);

// ==========================================
// MARCADORES DE ZONAS
// ==========================================

function crearZona(nombre, posicionX, posicionZ, color) {
    const zona = new THREE.Group();
    
    const anilloGeo = new THREE.RingGeometry(1.5, 2, 32);
    const anilloMat = new THREE.MeshBasicMaterial({
        color: color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4
    });
    const anillo = new THREE.Mesh(anilloGeo, anilloMat);
    anillo.rotation.x = -Math.PI / 2;
    anillo.position.set(posicionX, 0.02, posicionZ);
    escena.add(anillo);
    
    const luzColumna = new THREE.CylinderGeometry(0.1, 0.1, 5, 16);
    const luzMat = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.15
    });
    const columna = new THREE.Mesh(luzColumna, luzMat);
    columna.position.set(posicionX, 2.5, posicionZ);
    escena.add(columna);
}

crearZona("Servidores", 0, 2, 0x00ff88);
crearZona("Red", -12, 0, 0x00aaff);
crearZona("Seguridad", 0, -8, 0xff4444);
crearZona("Respaldo", -13, -15, 0xffaa00);
crearZona("Nube", 0, 6, 0x66ccff);
crearZona("Usuarios", 15, -15, 0xaa66ff);

// ==========================================
//  ELEMENTOS DE CIBERSEGURIDAD
// ==========================================

function crearCandado(posicionX, posicionZ, color) {
    const candado = new THREE.Group();
    
    const baseGeo = new THREE.BoxGeometry(1.2, 1, 0.6);
    const baseMat = new THREE.MeshStandardMaterial({ color: color, metalness: 0.7 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 0.5;
    candado.add(base);
    
    const arcoGeo = new THREE.TorusGeometry(0.35, 0.08, 8, 16, Math.PI);
    const arcoMat = new THREE.MeshStandardMaterial({ color: color, metalness: 0.9 });
    const arco = new THREE.Mesh(arcoGeo, arcoMat);
    arco.rotation.z = Math.PI / 2;
    arco.position.y = 1.1;
    candado.add(arco);
    
    const luzGeo = new THREE.SphereGeometry(0.08);
    const luzMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const luz = new THREE.Mesh(luzGeo, luzMat);
    luz.position.y = 0.55;
    luz.position.z = 0.32;
    candado.add(luz);
    
    candado.position.set(posicionX, 0, posicionZ);
    candado.userData.luz = luz;
    return candado;
}

function crearEscudo(posicionX, posicionZ) {
    const escudo = new THREE.Group();
    
    const escudoGeo = new THREE.SphereGeometry(5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
    const escudoMat = new THREE.MeshBasicMaterial({
        color: 0x00aaff,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide
    });
    const cupula = new THREE.Mesh(escudoGeo, escudoMat);
    cupula.rotation.x = -Math.PI / 2;
    cupula.position.y = 0.5;
    escudo.add(cupula);
    
    const anilloGeo = new THREE.RingGeometry(4.8, 5, 64);
    const anilloMat = new THREE.MeshBasicMaterial({
        color: 0x00aaff,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide
    });
    const borde = new THREE.Mesh(anilloGeo, anilloMat);
    borde.rotation.x = -Math.PI / 2;
    borde.position.y = 0.1;
    escudo.add(borde);
    
    escudo.position.set(posicionX, 0, posicionZ);
    return escudo;
}

function crearLineaRed(puntoInicio, puntoFin, color) {
    const puntos = [];
    puntos.push(new THREE.Vector3(puntoInicio.x, puntoInicio.y, puntoInicio.z));
    puntos.push(new THREE.Vector3(puntoFin.x, puntoFin.y, puntoFin.z));
    
    const geometria = new THREE.BufferGeometry().setFromPoints(puntos);
    const material = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.4
    });
    const linea = new THREE.Line(geometria, material);
    return linea;
}

const candados = [];
const candado1 = crearCandado(-10, -6, 0x228822);
const candado2 = crearCandado(10, -6, 0x228822);
const candado3 = crearCandado(0, 8, 0x228822);

escena.add(candado1, candado2, candado3);
candados.push(candado1, candado2, candado3);

const escudo = crearEscudo(0, 2);
escena.add(escudo);

// Conexiones entre routers y servidores
const coloresRed = [0x00ff88, 0x00aaff, 0xffaa00, 0xff4466];
const posicionesServidores = [-7, -3, 3, 7];

for (let i = 0; i < posicionesServidores.length; i++) {
    const lineaIzq = crearLineaRed(
        { x: posicionesServidores[i], y: 2.5, z: 2 },
        { x: -12, y: 0.6, z: 0 },
        coloresRed[i]
    );
    escena.add(lineaIzq);
    
    const lineaDer = crearLineaRed(
        { x: posicionesServidores[i], y: 2.5, z: 2 },
        { x: 12, y: 0.6, z: 0 },
        coloresRed[i]
    );
    escena.add(lineaDer);
    
    for (let j = i + 1; j < posicionesServidores.length; j++) {
        const linea = crearLineaRed(
            { x: posicionesServidores[i], y: 3, z: 2 },
            { x: posicionesServidores[j], y: 3, z: 2 },
            coloresRed[i]
        );
        escena.add(linea);
    }
}

// ==========================================
//  RECORRIDO GUIADO AUTOMÁTICO
// ==========================================

let recorridoActivo = false;
let indiceZonaActual = 0;
const tiempoEstancia = 5000;
let tiempoUltimoCambio = 0;

const zonasRecorrido = [
    {
        nombre: "Zona de Servidores",
        descripcion: "Donde vive la información. Los servidores almacenan bases de datos, archivos y aplicaciones que usa la organización.",
        posicionCamara: new THREE.Vector3(0, 7, 14),
        mirarHacia: new THREE.Vector3(0, 2, 2)
    },
    {
        nombre: "Red y Conectividad",
        descripcion: "Los routers dirigen el tráfico de información entre dispositivos, servidores y la nube. Sin red, los datos no llegan a nadie.",
        posicionCamara: new THREE.Vector3(-18, 6, 5),
        mirarHacia: new THREE.Vector3(-12, 1, 0)
    },
    {
        nombre: "Firewall y Seguridad",
        descripcion: "El firewall funciona como una barrera que filtra el tráfico y bloquea accesos no autorizados antes de que lleguen a tus datos.",
        posicionCamara: new THREE.Vector3(0, 6, -14),
        mirarHacia: new THREE.Vector3(0, 2, -8)
    },
    {
        nombre: "Copias de Respaldo",
        descripcion: "La información se duplica en ubicaciones distintas. Si algo falla, siempre tienes una copia segura.",
        posicionCamara: new THREE.Vector3(-10, 5, -20),
        mirarHacia: new THREE.Vector3(-13, 0.5, -15)
    },
    {
        nombre: " La Nube",
        descripcion: "Espacio de almacenamiento externo accesible desde internet. Tus datos están disponibles estés donde estés.",
        posicionCamara: new THREE.Vector3(0, 14, 12),
        mirarHacia: new THREE.Vector3(0, 9, 0)
    },
    {
        nombre: "Dispositivos y Conexión Externa",
        descripcion: "Desde tu equipo te conectas a la red y a la nube. Toda esta infraestructura trabaja en conjunto para que tus datos estén disponibles y protegidos.",
        posicionCamara: new THREE.Vector3(20, 6, -10),
        mirarHacia: new THREE.Vector3(0, 4, 0)
    }
];

let objetivoPosicion = camara.position.clone();
let objetivoMirar = new THREE.Vector3(0, 2, 0);

function irAZona(indice) {
    if (indice < 0 || indice >= zonasRecorrido.length) return;
    const zona = zonasRecorrido[indice];
    objetivoPosicion.copy(zona.posicionCamara);
    objetivoMirar.copy(zona.mirarHacia);
    console.log(`📍 ${zona.nombre}: ${zona.descripcion}`);
}

console.log("%c🎬 Recorrido Guiado — Comandos:", "font-weight: bold; font-size: 14px; color: #00aaff;");
console.log("%ciniciarRecorrido() → Inicia el tour automático", "color: #00ff88;");
console.log("%cpausarRecorrido() → Detiene el tour", "color: #ff4466;");
console.log("%czonaSiguiente() → Avanza a la siguiente zona", "color: #ffaa00;");

window.iniciarRecorrido = function() {
    recorridoActivo = true;
    indiceZonaActual = 0;
    tiempoUltimoCambio = Date.now();
    irAZona(indiceZonaActual);
    console.log("%c▶ Recorrido iniciado", "color: #00ff88; font-weight: bold;");
};

window.pausarRecorrido = function() {
    recorridoActivo = false;
    console.log("%c⏸ Recorrido pausado", "color: #ffaa00; font-weight: bold;");
};

window.zonaSiguiente = function() {
    indiceZonaActual = (indiceZonaActual + 1) % zonasRecorrido.length;
    irAZona(indiceZonaActual);
};

// ==========================================
//  FUNCIÓN DE ANIMACIÓN PRINCIPAL
// ==========================================

function animar() {
    requestAnimationFrame(animar);
    
    const tiempo = reloj.getElapsedTime();
    const ahora = Date.now();
    
    // Recorrido guiado automático
    if (recorridoActivo) {
        camara.position.lerp(objetivoPosicion, 0.015);
        camara.lookAt(objetivoMirar);
        controles.enabled = false;
        
        if (ahora - tiempoUltimoCambio > tiempoEstancia) {
            tiempoUltimoCambio = ahora;
            indiceZonaActual = (indiceZonaActual + 1) % zonasRecorrido.length;
            irAZona(indiceZonaActual);
        }
    } else {
        controles.enabled = true;
    }
    
    // Animar partículas de la nube
    particulasNube.forEach((p, i) => {
        p.position.y += Math.sin(tiempo * 0.3 + p.userData.desplazamiento) * 0.008;
        p.position.x += Math.cos(tiempo * 0.2 + i * 0.5) * 0.003;
        p.material.opacity = 0.4 + Math.sin(tiempo * 0.5 + i) * 0.2;
    });
    
    // Luces parpadeantes de servidores
    servidores.forEach((servidor, i) => {
        if (servidor.userData.luz) {
            const velocidad = 0.5 + (i % 4) * 0.3;
            const brillo = (Math.sin(tiempo * velocidad + i) * 0.4) + 0.6;
            servidor.userData.luz.material.opacity = brillo;
        }
    });
    
    // Luces de candados cambian de color
    candados.forEach((candado, i) => {
        if (candado.userData.luz) {
            const parpadeo = Math.sin(tiempo * 2 + i * 2) * 0.5 + 0.5;
            candado.userData.luz.material.opacity = parpadeo;
            candado.userData.luz.material.color.setHex(
                parpadeo > 0.6 ? 0x00ff00 : 0xff3333
            );
        }
    });
    
    controles.update();
    renderizador.render(escena, camara);
}

animar();

window.addEventListener('resize', () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
});
