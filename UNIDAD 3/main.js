import * as THREE from 'three';

// ESCENA, CÁMARA Y RENDERIZADOR
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x1a1a2e);

const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camara.position.z = 8;

const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);

// ILUMINACIÓN
const luzAmbiente = new THREE.AmbientLight(0xffffff, 0.5);
escena.add(luzAmbiente);

const luzPuntual = new THREE.PointLight(0xffffff, 1);
luzPuntual.position.set(5, 5, 5);
escena.add(luzPuntual);

// SEMÁFORO FLOTANTE
const geometriaCaja = new THREE.BoxGeometry(1.5, 4, 1);
const materialCaja = new THREE.MeshStandardMaterial({ color: 0x333333 });
const cajaSemaforo = new THREE.Mesh(geometriaCaja, materialCaja);
cajaSemaforo.position.x = -3;
escena.add(cajaSemaforo);

const geometriaEsfera = new THREE.SphereGeometry(0.4, 32, 32);

const materialRojo = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0x330000 });
const esferaRoja = new THREE.Mesh(geometriaEsfera, materialRojo);
esferaRoja.position.set(-3, 1.2, 0.6);
escena.add(esferaRoja);

const materialAmarillo = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0x333300 });
const esferaAmarilla = new THREE.Mesh(geometriaEsfera, materialAmarillo);
esferaAmarilla.position.set(-3, 0, 0.6);
escena.add(esferaAmarilla);

const materialVerde = new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x003300 });
const esferaVerde = new THREE.Mesh(geometriaEsfera, materialVerde);
esferaVerde.position.set(-3, -1.2, 0.6);
escena.add(esferaVerde);

// CUBO PALPITANTE
const geometriaCubo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const materialCubo = new THREE.MeshStandardMaterial({ color: 0xff1493, wireframe: true });
const cubo = new THREE.Mesh(geometriaCubo, materialCubo);
cubo.position.x = 3;
escena.add(cubo);

// ANIMACIÓN
function animar() {
    requestAnimationFrame(animar);

    cajaSemaforo.rotation.y += 0.005;
    esferaRoja.rotation.y += 0.005;
    esferaAmarilla.rotation.y += 0.005;
    esferaVerde.rotation.y += 0.005;

    let escala = 1 + Math.sin(Date.now() * 0.003) * 0.3;
    cubo.scale.set(escala, escala, escala);
    cubo.rotation.x += 0.01;
    cubo.rotation.y += 0.01;

    renderizador.render(escena, camara);
}
animar();

// RESPONSIVE
window.addEventListener('resize', () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
});
