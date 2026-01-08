import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'


/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')




// texture loading manager
const loadingManager = new THREE.LoadingManager()
loadingManager.onStart = () =>{
    console.log('onStart')
}
loadingManager.onLoad = () =>{
    console.log('onLoad')
}
loadingManager.onProgress = () =>{
    console.log('onProgress')
}
loadingManager.onError = () =>{
    console.log('onError')
}

// loading textures
const Loader = new THREE.TextureLoader(loadingManager)


// sky
const sky = Loader.load('/textures/sky/galaxy.jpg')

// Scene
const scene = new THREE.Scene()
// scene.background = sky

let ghostSkull;
let chair;
let tree;
let shovel;
let brokenCar;
let logAxe;
let coffin;
let deadTree;
let graveStone;

// fog
const fog = new THREE.Fog('#262837', 1, 17)
scene.fog = fog


// models

const GLTFloader = new GLTFLoader()
 GLTFloader.load('/models/ghostSkull.glb', (gltf) => {
    ghostSkull = gltf.scene;
    ghostSkull.position.set(0, 2.5, 3)
    // ghostSkull.rotation.y = Math.PI / 2
    ghostSkull.scale.set(0.3, 0.3, 0.3)
    scene.add(ghostSkull)
 })
 GLTFloader.load('/models/chair.glb', (gltf) => {
    chair = gltf.scene;
    chair.position.set(-1.5, 0, 2.3)
    // ghostSkull.rotation.y = Math.PI / 2
    chair.scale.set(0.5, 0.5, 0.5)
    scene.add(chair)
 })
 GLTFloader.load('/models/tree.glb', (gltf) => {
    tree = gltf.scene;
    tree.position.set(4.4, 0, 0)
    // ghostSkull.rotation.y = Math.PI / 2
    tree.scale.set(0.5, 0.5, 0.5)
    tree.castShadow = true
    scene.add(tree)
 })
  GLTFloader.load('/models/shovel.glb', (gltf) => {
    shovel = gltf.scene;
    shovel.position.set(1.1, 0.8, -4)
    shovel.rotation.y = Math.PI
    shovel.scale.set(0.5, 0.5, 0.5)
    scene.add(shovel)
 })
 GLTFloader.load('/models/brokenCar.glb', (gltf) => {
    brokenCar = gltf.scene;
    brokenCar.position.set(4.4, 0, -5)
    // ghostSkull.rotation.y = Math.PI / 2
    brokenCar.scale.set(0.5, 0.5, 0.5)
    scene.add(brokenCar)
 })
 GLTFloader.load('/models/logAxe.glb', (gltf) => {
    logAxe = gltf.scene;
    logAxe.position.set(-5, 0.28, 5)
    // ghostSkull.rotation.y = Math.PI / 2
    logAxe.scale.set(5, 5, 5)
    scene.add(logAxe)
 })
  GLTFloader.load('/models/deadTree.glb', (gltf) => {
    deadTree = gltf.scene;
    deadTree.position.set(-7, 0.28, 5)
    // ghostSkull.rotation.y = Math.PI / 2
    deadTree.scale.set(0.5, 0.5, 0.5)
    scene.add(deadTree)
 })
  GLTFloader.load('/models/coffin.glb', (gltf) => {
    coffin = gltf.scene;
    coffin.position.set(0, -0.3, -4)
    coffin.rotation.y = 2
    coffin.scale.set(0.5, 0.5, 0.5)
    scene.add(coffin)
 })
  GLTFloader.load('/models/graveStone.glb', (gltf) => {
    graveStone = gltf.scene;
    graveStone.position.set(-1, -0.3, -3.6)
    graveStone.rotation.y = 2
    graveStone.scale.set(0.5, 0.5, 0.5)
    scene.add(graveStone)
 })
/**
 * Textures
 */
// door textures
const doorAlphaTexture = Loader.load('/textures/door/alpha.jpg')
const doorAmbientOcclusionTexture = Loader.load('/textures/door/ambientOcclusion.jpg')
const doorColorTexture = Loader.load('/textures/door/color.jpg')
const doorHeightTexture = Loader.load('/textures/door/height.jpg')
const doorMetalnessTexture = Loader.load('/textures/door/metalness.jpg')
const doorNormalTexture = Loader.load('/textures/door/normal.jpg')
const doorRoughnessTexture = Loader.load('/textures/door/roughness.jpg')

// wall textures
const wallAmbientOcclusionTexture = Loader.load('/textures/bricks/ambientOcclusion.jpg')
const wallColorTexture = Loader.load('/textures/bricks/color.jpg')
const wallNormalTexture = Loader.load('/textures/bricks/normal.jpg')
const wallRoughnessTexture = Loader.load('/textures/bricks/roughness.jpg')


// grass textures
const grassAmbientOcclusionTexture = Loader.load('/textures/grass/ambientOcclusion.jpg')
const grassColorTexture = Loader.load('/textures/grass/color.jpg')
const grassNormalTexture = Loader.load('/textures/grass/normal.jpg')
const grassRoughnessTexture = Loader.load('/textures/grass/roughness.jpg')
// grass repeat 
grassAmbientOcclusionTexture.repeat.set(8, 8)
grassColorTexture.repeat.set(8, 8)
grassNormalTexture.repeat.set(8, 8)
grassRoughnessTexture.repeat.set(8, 8)

grassAmbientOcclusionTexture.wrapS = THREE.RepeatWrapping
grassColorTexture.wrapS = THREE.RepeatWrapping
grassNormalTexture.wrapS = THREE.RepeatWrapping
grassRoughnessTexture.wrapS = THREE.RepeatWrapping

grassAmbientOcclusionTexture.wrapT = THREE.RepeatWrapping
grassColorTexture.wrapT = THREE.RepeatWrapping
grassNormalTexture.wrapT = THREE.RepeatWrapping
grassRoughnessTexture.wrapT = THREE.RepeatWrapping

// roof textures
const roofColorTexture = Loader.load('/textures/roof/roof.jpg')



/**
 * House
 */
// House group 
const house = new THREE.Group()
scene.add(house)

// walls
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.5, 4),
    new THREE.MeshStandardMaterial({
        map: wallColorTexture,
        transparent: true,
        aoMap: wallAmbientOcclusionTexture,
        roughnessMap: wallRoughnessTexture,
        normalMap: wallNormalTexture
    })
)
walls.geometry.setAttribute('uv2',new THREE.Float32BufferAttribute(walls.geometry.attributes.uv.array, 2))
walls.position.y = 2.5 / 2
house.add(walls)

// roof
const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 1, 4),
    new THREE.MeshStandardMaterial({
        map: roofColorTexture
    })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 2.5 + 0.5
house.add(roof)

// door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
    new THREE.MeshStandardMaterial({
        map: doorColorTexture,
        metalnessMap: doorMetalnessTexture,
        // metalness: 0.45,
        // roughness: 0.65,
        transparent: true,
        alphaMap: doorAlphaTexture,
        aoMapIntensity: 1,
        displacementMap: doorHeightTexture,
        displacementScale: 0.1,
        normalMap: doorNormalTexture,
        aoMap: doorAmbientOcclusionTexture,
        roughnessMap: doorRoughnessTexture

    })
    
)
door.geometry.setAttribute('uv2',new THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2))

door.position.y = 1
door.position.z = 2.001
house.add(door)

// bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({color: '#89c854'})

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-0.8, 0.1, 2.2)

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-1, 0.05, 2.6)

house.add(bush1, bush2, bush3, bush4)

// graves/ tomb stone
const graves = new THREE.Group()
scene.add(graves) 
const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({color: '#b2b6b1'})

for (let i = 0; i < 50; i++){
    const angle = Math.random() * Math.PI * 2
    const radius = 3 + Math.random() * 6
    const x = Math.sin(angle) * radius
    const z = Math.cos(angle) * radius

    const grave = new THREE.Mesh(graveGeometry, graveMaterial)
    grave.position.set(x , 0.3, z)
    grave.rotation.y =  (Math.random() - 0.5) * 0.4
    grave.rotation.z =  (Math.random() - 0.5) * 0.4
    grave.castShadow = true
    graves.add(grave)
}




// Floor
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ 
        map: grassColorTexture,
        transparent: true,
        aoMap: grassAmbientOcclusionTexture,
        roughnessMap: grassRoughnessTexture,
        normalMap: grassNormalTexture
     })
)
floor.geometry.setAttribute('uv2',new THREE.Float32BufferAttribute(floor.geometry.attributes.uv.array, 2))
floor.rotation.x = - Math.PI * 0.5
floor.position.y = 0
scene.add(floor)

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#b9d5ff', 0.12)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light
const moonLight = new THREE.DirectionalLight('#b9d5ff', 0.20)
moonLight.position.set(4, 5, - 2)
gui.add(moonLight, 'intensity').min(0).max(1).step(0.001)
gui.add(moonLight.position, 'x').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'y').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'z').min(- 5).max(5).step(0.001)
scene.add(moonLight)

// doorLight
const doorLight = new THREE.PointLight('#ff7d46', 1, 7)
doorLight.position.set(0, 2.2, 2.7)
house.add(doorLight)

/**
 * Ghost
 */
const ghost1 = new THREE.PointLight('#ff00ff', 2, 3)
scene.add(ghost1)

const ghost2 = new THREE.PointLight('#00ffff', 2, 3)
scene.add(ghost2)

const ghost3 = new THREE.PointLight('#ffff00', 2, 3)
scene.add(ghost3)

// const ghostSkull = new GLTFLoader()
// scene.add(ghostSkull)



/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 8
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor('#262837')

/**
 * Shadows
 */
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
// can cast shadows
moonLight.castShadow = true
doorLight.castShadow = true
ghost1.castShadow = true
ghost2.castShadow = true
ghost3.castShadow = true
walls.castShadow = true
bush1.castShadow = true
bush2.castShadow = true
bush3.castShadow = true
bush4.castShadow = true


// can receive shadow
floor.receiveShadow = true

// optimization of shadows
moonLight.shadow.mapSize.width = 256
moonLight.shadow.mapSize.height = 256
moonLight.shadow.camera.far = 15

doorLight.shadow.mapSize.width = 256
doorLight.shadow.mapSize.height = 256
doorLight.shadow.camera.far = 7

ghost1.shadow.mapSize.width = 256
ghost1.shadow.mapSize.height = 256
ghost1.shadow.camera.far = 7

ghost2.shadow.mapSize.width = 256
ghost2.shadow.mapSize.height = 256
ghost2.shadow.camera.far = 7

ghost3.shadow.mapSize.width = 256
ghost3.shadow.mapSize.height = 256
ghost3.shadow.camera.far = 7



/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // update ghosts
    const ghost1angle = elapsedTime * 0.5
    ghost1.position.x = Math.cos(ghost1angle) * 4
    ghost1.position.z = Math.sin(ghost1angle) * 4
    ghost1.position.y = Math.sin(ghost1angle * 3) 

     const ghost2angle = -elapsedTime * 0.32
    ghost2.position.x = Math.cos(ghost2angle) * 5
    ghost2.position.z = Math.sin(ghost2angle) * 5
    ghost2.position.y = Math.sin(ghost2angle * 4) + Math.sin(elapsedTime * 2.5) 

     const ghost3angle = -elapsedTime * 0.18
    ghost3.position.x = Math.cos(ghost3angle) * (7 + Math.sin(elapsedTime * 0.32))
    ghost3.position.z = Math.sin(ghost3angle) * (7 + Math.sin(elapsedTime * 0.7))
    ghost3.position.y = Math.sin(ghost3angle * 4) +  Math.sin(elapsedTime * 2.5)

    
    
    if (ghostSkull) {
    //     const ghostangle = elapsedTime * 0.5
    // ghostSkull.position.x = Math.cos(ghostangle) * 4
    // ghostSkull.position.z = Math.sin(ghostangle) * 4
    // ghostSkull.position.y = Math.sin(ghostangle * 3) 
    // ghostSkull.rotation.y = -0.3 * (ghostangle) 
    // const radius = 6
    // const x = Math.cos(elapsedTime) * radius
    // const z = Math.sin(elapsedTime) * radius
    // ghostSkull.position.set(x, 0, z)

    // const nextX = Math.cos(elapsedTime + 0.1) * radius
    // const nextZ = Math.sin(elapsedTime + 0.1) * radius

    // ghostSkull.lookAt(nextX, 0, nextZ)
    ghostSkull.position.y = Math.sin(elapsedTime) * 0.5
    }
    

    // Update controls
    controls.autoRotate = false
    controls.autoRotateSpeed = 0.5
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()