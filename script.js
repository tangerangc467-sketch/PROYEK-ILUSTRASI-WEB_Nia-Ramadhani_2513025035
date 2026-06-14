const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c1020); 

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(14, 15, 22); 

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; 
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2 - 0.05; 

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 0.8);
sunLight.position.set(15, 25, 10);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
scene.add(sunLight);

const sirineLight = new THREE.PointLight(0xff0000, 0, 10);
sirineLight.position.set(-4, 4.2, 0.8);
scene.add(sirineLight);

const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });


const ground = new THREE.Mesh(
    new THREE.BoxGeometry(40, 0.1, 40),
    new THREE.MeshStandardMaterial({ color: 0x2e4a25, roughness: 0.9 })
);
ground.position.y = -0.05;
ground.receiveShadow = true;
scene.add(ground);

const roadGeo = new THREE.PlaneGeometry(7, 40);
const roadMat = new THREE.MeshStandardMaterial({ color: 0x222225, roughness: 0.8 });
const road = new THREE.Mesh(roadGeo, roadMat);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.01, 0); 
road.receiveShadow = true;
scene.add(road);

const roadLine = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 40), new THREE.MeshBasicMaterial({ color: 0xffffff }));
roadLine.rotation.x = -Math.PI / 2;
roadLine.position.set(0, 0.02, 0);
scene.add(roadLine);

const track = new THREE.Mesh(new THREE.PlaneGeometry(40, 3), new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.9 }));
track.rotation.x = -Math.PI / 2;
track.position.set(0, 0.01, 2.5); 
track.receiveShadow = true;
scene.add(track);

const ironMat = new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 0.8, roughness: 0.2 });
const rail1 = new THREE.Mesh(new THREE.BoxGeometry(40, 0.15, 0.15), ironMat);
rail1.position.set(0, 0.08, 1.6);
rail1.castShadow = true;
scene.add(rail1);

const rail2 = new THREE.Mesh(new THREE.BoxGeometry(40, 0.15, 0.15), ironMat);
rail2.position.set(0, 0.08, 3.4);
rail2.castShadow = true;
scene.add(rail2);

const pillarLeft = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4, 0.4), new THREE.MeshStandardMaterial({ color: 0x333333 }));
pillarLeft.position.set(-4, 2, 0.8); 
pillarLeft.castShadow = true;
scene.add(pillarLeft);

const dudukanLeft = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
dudukanLeft.position.set(-4, 3.5, 0.8);
scene.add(dudukanLeft);

const sirineMesh = new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 32), new THREE.MeshBasicMaterial({ color: 0xcc0000 }));
sirineMesh.position.set(-4, 4.2, 0.8);
scene.add(sirineMesh);

const pillarRight = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4, 0.4), new THREE.MeshStandardMaterial({ color: 0x333333 }));
pillarRight.position.set(4, 2, 4.2); 
pillarRight.castShadow = true;
scene.add(pillarRight);

const dudukanRight = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
dudukanRight.position.set(4, 3.5, 4.2);
scene.add(dudukanRight);


// 6. OBJEK UTAMA: KERETA API
const trainGroup = new THREE.Group();
const bodyKereta = new THREE.Mesh(new THREE.BoxGeometry(11, 2.2, 1.8), new THREE.MeshStandardMaterial({ color: 0x0055aa, roughness: 0.4 }));
bodyKereta.position.y = 1.2;
bodyKereta.castShadow = true;
trainGroup.add(bodyKereta);

const atapKereta = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.3, 1.7), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
atapKereta.position.y = 2.35;
trainGroup.add(atapKereta);

const windowGeo = new THREE.BoxGeometry(0.6, 0.5, 1.85);
const windowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
for (let i = -4.5; i <= 4.5; i += 1.5) {
    const win = new THREE.Mesh(windowGeo, windowMat);
    win.position.set(i, 1.4, 0);
    trainGroup.add(win);
}
trainGroup.position.set(25, 0, 2.5); 
scene.add(trainGroup);


const carGroup = new THREE.Group();
const carBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 3), new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.5 }));
carBase.position.y = 0.55;
carBase.castShadow = true;
carGroup.add(carBase);

const carTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.6), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.2 }));
carTop.position.set(0, 1.2, -0.2);
carTop.castShadow = true;
carGroup.add(carTop);

const wheelGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.2, 16);
wheelGeo.rotateZ(Math.PI / 2); 

const wCar1 = new THREE.Mesh(wheelGeo, wheelMat); wCar1.position.set(0.85, 0.25, 0.8); carGroup.add(wCar1);
const wCar2 = new THREE.Mesh(wheelGeo, wheelMat); wCar2.position.set(-0.85, 0.25, 0.8); carGroup.add(wCar2);
const wCar3 = new THREE.Mesh(wheelGeo, wheelMat); wCar3.position.set(0.85, 0.25, -0.8); carGroup.add(wCar3);
const wCar4 = new THREE.Mesh(wheelGeo, wheelMat); wCar4.position.set(-0.85, 0.25, -0.8); carGroup.add(wCar4);

carGroup.position.set(-1.6, 0, 18); 
scene.add(carGroup);


const bikeGroup = new THREE.Group();
const bikeBody = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, 1.6), new THREE.MeshStandardMaterial({ color: 0xf0ad4e, roughness: 0.4 }));
bikeBody.position.y = 0.65;
bikeBody.castShadow = true;
bikeGroup.add(bikeBody);

const stang = new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 0.1), new THREE.MeshStandardMaterial({ color: 0x111111 }));
stang.position.set(0, 1.1, -0.5);
bikeGroup.add(stang);

const wBike1 = new THREE.Mesh(wheelGeo, wheelMat); wBike1.position.set(0, 0.25, 0.6); bikeGroup.add(wBike1);
const wBike2 = new THREE.Mesh(wheelGeo, wheelMat); wBike2.position.set(0, 0.25, -0.6); bikeGroup.add(wBike2);

bikeGroup.position.set(1.6, 0, -18); 
scene.add(bikeGroup);


const palangLeftGroup = new THREE.Group();
const palangLeftMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.5, 16), new THREE.MeshStandardMaterial({ color: 0xdd2222 }));
palangLeftMesh.rotation.z = Math.PI / 2;
palangLeftMesh.position.x = 2.75; 
palangLeftMesh.castShadow = true;
palangLeftGroup.add(palangLeftMesh);
palangLeftGroup.position.set(-4, 3.5, 0.8); 
scene.add(palangLeftGroup);

const palangRightGroup = new THREE.Group();
const palangRightMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.5, 16), new THREE.MeshStandardMaterial({ color: 0xdd2222 }));
palangRightMesh.rotation.z = -Math.PI / 2;
palangRightMesh.position.x = -2.75; 
palangRightMesh.castShadow = true;
palangRightGroup.add(palangRightMesh);
palangRightGroup.position.set(4, 3.5, 4.2); 
scene.add(palangRightGroup);

palangLeftGroup.rotation.z = Math.PI / 2; 
palangRightGroup.rotation.z = -Math.PI / 2; 


let lampuSirineAktif = false;
let palangSudutLeftTarget = Math.PI / 2; 
let palangSudutRightTarget = -Math.PI / 2; 
let waktuFlicker = 0;
let palangMulaiMenutup = false;

const btnPanggil = document.getElementById('btn-panggil');
btnPanggil.addEventListener('click', () => {
    trainGroup.position.x = 25; 
});

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('click', (event) => {
    if (event.target.closest('#ui-panel')) return; 

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(sirineMesh);

    if (intersects.length > 0) {
        lampuSirineAktif = !lampuSirineAktif;
        if (!lampuSirineAktif) {
            sirineMesh.material.color.setHex(0xcc0000);
            sirineLight.intensity = 0;
        }
    }
});


function animate() {
    requestAnimationFrame(animate);

    trainGroup.position.x -= 0.16;

    if (trainGroup.position.x < 16 && trainGroup.position.x > -12) {
        palangSudutLeftTarget = 0;       
        palangSudutRightTarget = 0;      
        lampuSirineAktif = true;         
    } else {
        palangSudutLeftTarget = Math.PI / 2;    
        palangSudutRightTarget = -Math.PI / 2;  
        
        if (trainGroup.position.x <= -12 && trainGroup.position.x > -13) {
            lampuSirineAktif = false;
            sirineMesh.material.color.setHex(0xcc0000);
            sirineLight.intensity = 0;
        }
    }

    if (trainGroup.position.x < -25) {
        trainGroup.position.x = 25;
    }

    palangLeftGroup.rotation.z = THREE.MathUtils.lerp(palangLeftGroup.rotation.z, palangSudutLeftTarget, 0.05);
    palangRightGroup.rotation.z = THREE.MathUtils.lerp(palangRightGroup.rotation.z, palangSudutRightTarget, 0.05);

    palangMulaiMenutup = (palangLeftGroup.rotation.z < 0.7);


    
    if (palangMulaiMenutup && carGroup.position.z > 5.5 && carGroup.position.z < 7.0) {
    } else {
        carGroup.position.z -= 0.08; 
        wCar1.rotation.x -= 0.15; wCar2.rotation.x -= 0.15;
        wCar3.rotation.x -= 0.15; wCar4.rotation.x -= 0.15;
    }
    if (carGroup.position.z < -20) carGroup.position.z = 20; 


    if (palangMulaiMenutup && bikeGroup.position.z < -0.5 && bikeGroup.position.z > -2.0) {
    } else {
        bikeGroup.position.z += 0.1; 
        wBike1.rotation.x += 0.2; wBike2.rotation.x += 0.2;
    }
    if (bikeGroup.position.z > 20) bikeGroup.position.z = -20; 


    if (lampuSirineAktif) {
        waktuFlicker += 0.25;
        if (Math.sin(waktuFlicker) > 0) {
            sirineMesh.material.color.setHex(0xff0000); 
            sirineLight.intensity = 3;
        } else {
            sirineMesh.material.color.setHex(0x330000); 
            sirineLight.intensity = 0;
        }
    }

    controls.update();
    
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Jalankan sistem animasi simulasi utama
animate();