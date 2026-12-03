import * as THREE from "three";
import { loadMesh } from "../helpers/meshLoader";
const countX = 2;
const countZ = 2;

// moves the entire fuhin train
let trainZ = -1;

// all of this is just for the wheels
const wheelZ = 0;
const wheelY = 0.1;
const wheelOffsetZ = 2.6;
const wheelOffsetX = 2.2;
const wheelScale = 1.05;
const smollWheelScale = 0.8;

export function maekTrain(parent) {
  // ill probably swap to a more dynamic positioning system or whatever the fuck its called later on, for now if aint broke dont fix it
  loadMesh(
    parent,
    "AssetsNFonts/Body/Cylindrical.obj",
    new THREE.Vector3(0, 0, 1 + trainZ),
  );

  loadMesh(
    parent,
    "AssetsNFonts/SmokeStackers/Default.obj",
    new THREE.Vector3(0, 1.8, 4.4 + trainZ),
  );

  loadMesh(
    parent,
    "AssetsNFonts/Headlights/SingleCircular.obj",
    new THREE.Vector3(0, 1, 5 + trainZ),
  );

  loadMesh(
    parent,
    "AssetsNFonts/Bell/Bell.obj",
    new THREE.Vector3(0, 2.6, trainZ + 3.1),
    new THREE.Vector3(0.35, 0.35, 0.35),
  );

  loadMesh(
    parent,
    "AssetsNFonts/SteamDome/Bean.obj",
    new THREE.Vector3(0, 2.3, trainZ),
  );

  loadMesh(
    parent,
    "AssetsNFonts/SteamDome/Sand.obj",
    new THREE.Vector3(0, 2.3, trainZ + 1.7),
  );

  for (let z = 0; z < countZ; z++) {
    for (let x = 0; x < countX; x++) {
      const posX = (x - (countX - 1) / 2) * wheelOffsetX;
      const posZ = wheelZ + (z - (countZ - 1) / 2) * wheelOffsetZ + trainZ;

      loadMesh(
        parent,
        "AssetsNFonts/NormalWheel.obj",
        new THREE.Vector3(posX, wheelY, posZ),
        new THREE.Vector3(wheelScale, wheelScale, wheelScale),
      );
    }
  }

  for (let x = 0; x < countX; x++) {
    const posX = (x - (countX - 1) / 2) * wheelOffsetX;
    const posZ = wheelZ + countZ + 1.8 + trainZ;

    loadMesh(
      parent,
      "AssetsNFonts/NormalWheel.obj",
      new THREE.Vector3(
        posX,
        wheelY - (wheelScale - smollWheelScale) / 2,
        posZ,
      ),
      new THREE.Vector3(wheelScale, smollWheelScale, smollWheelScale),
    );
  }
}
