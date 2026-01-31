import * as THREE from 'three';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

// Get window dimensions
const h = window.innerHeight;
const w = window.innerWidth;

// Create a renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

// Create a scene
const scene = new THREE.Scene();

// Create a camera
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 10);
camera.position.z = 5;

// Add orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Create a green icosahedron mesh (I called it cube for simplicity)
const geometry = new THREE.IcosahedronGeometry(1, 2);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00, flatShading: true });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

//add a wiremeshmaterial
const wireMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true})
const wireframe = new THREE.Mesh(geometry, wireMat);
wireframe.scale.setScalar(1.001);
cube.add(wireframe);

//hemispheric light
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x111111, 1);
hemiLight.position.set(0, 20, 0);
scene.add(hemiLight);

// Render the scene
function animate() {
    requestAnimationFrame(animate);
    // cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    controls.update();
    renderer.render(scene, camera);
}
animate();