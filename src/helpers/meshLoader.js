import * as THREE from "three";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

// all the materials
const leMaterials = {
  baseLight: new THREE.MeshStandardMaterial({
    name: "Light",
    color: 0xcfb78c,
    roughness: 0.45,
    metalness: 0.4,
  }),
  base: new THREE.MeshStandardMaterial({
    name: "Base",
    color: 0x2f3d18,
    roughness: 0.55,
    metalness: 0.3,
  }),
  accent: new THREE.MeshStandardMaterial({
    name: "Accent",
    color: 0xc98a2c,
    metalness: 0.45,
    roughness: 0.2,
  }),
  window: new THREE.MeshStandardMaterial({
    name: "Window",
    color: 0xfaf3be,
    roughness: 0.15,
    metalness: 0.1,
    emissive: 0xfaf3be,
    emissiveIntensity: 5,
  }),
  wheel: new THREE.MeshStandardMaterial({
    name: "WheelIn",
    color: 0xffffff,
  }),
  light: new THREE.MeshStandardMaterial({
    name: "Glow",
    emissive: 0xfaf3be,
    emissiveIntensity: 10,
  }),
  bell: new THREE.MeshStandardMaterial({
    name: "Bell",
    color: 0xca8136,
    roughness: 0.4,
    metalness: 0.6,
  }),
};

export function loadMesh(
  parent,
  path,
  position = new THREE.Vector3(0, 0, 0),
  newScale = new THREE.Vector3(1, 1, 1),
) {
  const loader = new OBJLoader();
  loader.load(
    path,
    (object) => {
      const materialList = Object.values(leMaterials);
      object.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          const match = materialList.find((mat) =>
            child.name.includes(mat.name),
          );
          if (match) child.material = match.clone();
        }
      });

      object.scale.copy(newScale);
      object.position.copy(position);
      parent.add(object);
    },
    undefined,
    (error) => {
      console.error("objfailed lol:", error);
    },
  );
}
