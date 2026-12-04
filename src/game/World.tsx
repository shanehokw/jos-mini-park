import { useGLTF } from "@react-three/drei";
import { objects, player, world } from "../data/scene";
import { Player } from "./Player";
import { SceneObjectView } from "./SceneObjectView";
import { CameraRig } from "./CameraRig";
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { playerState } from "./state";
import { world as worldConfig } from "../data/scene";

/** Sunlight that follows the player, so shadows stay sharp however big the park is. */
const SUN_OFFSET = new THREE.Vector3(6, 12, 6);
const SHADOW_RANGE = 18;
function Sun() {
  const light = useRef<THREE.DirectionalLight>(null);
  useEffect(() => {
    if (light.current) light.current.parent?.add(light.current.target);
  }, []);
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    l.target.position.set(playerState.x, 0, playerState.z);
    l.position.copy(l.target.position).add(SUN_OFFSET);
  });
  return (
    <directionalLight
      ref={light}
      color={worldConfig.sunColor}
      intensity={worldConfig.sunIntensity}
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-SHADOW_RANGE}
      shadow-camera-right={SHADOW_RANGE}
      shadow-camera-top={SHADOW_RANGE}
      shadow-camera-bottom={-SHADOW_RANGE}
      shadow-camera-far={50}
    />
  );
}

// Start downloading every model at once instead of one by one
new Set([player.model, ...objects.map((o) => o.model)]).forEach((url) =>
  useGLTF.preload(url),
);

export function World() {
  return (
    <>
      <color attach="background" args={[world.skyColor]} />
      <fog attach="fog" args={[world.skyColor, 20, 40]} />
      <hemisphereLight args={[world.skyLightColor, world.groundLightColor, world.skyLightIntensity]} />
      <Sun />

      {/* Ground */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[world.size, world.size]} />
        <meshStandardMaterial color={world.groundColor} />
      </mesh>
      {/* Grass beyond the park edge, so the world doesn't end in a cliff */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01}>
        <planeGeometry args={[world.size * 4, world.size * 4]} />
        <meshStandardMaterial color={world.groundColor} />
      </mesh>

      {objects.map((o) => (
        <SceneObjectView key={o.id} obj={o} />
      ))}
      <Player />
      <CameraRig />
    </>
  );
}
