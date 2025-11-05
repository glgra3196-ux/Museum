import { useRef, useLayoutEffect, useState, useMemo } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const INTERACTION_DISTANCE_LIMIT = 10;

export function Painting({
  data,
  onPaintingClick,
  setHoverInfo,
  playerPosition,
}) {
  const { scene } = useGLTF(data.modelUrl);
  const texture = useTexture(data.imageUrl);
  const paintingRef = useRef();
  const paintingWorldPosition = useRef(new THREE.Vector3());
  const [isHovered, setIsHovered] = useState(false);

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  const paintingMaterial = useMemo(() => {
    texture.flipY = false;
    return new THREE.MeshStandardMaterial({
      map: texture,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: texture,
      emissiveIntensity: isHovered ? 1 : 0.5,
    });
  }, [texture, isHovered]);

  useMemo(() => {
    if (!clonedScene || !paintingMaterial) return;
    clonedScene.traverse((child) => {
      if (child.isMesh) child.material = paintingMaterial;
    });
  }, [clonedScene, paintingMaterial]);

  useLayoutEffect(() => {
    if (paintingRef.current) {
      paintingRef.current.getWorldPosition(paintingWorldPosition.current);
    }
  }, []);

  const isPlayerClose = () => {
    if (!playerPosition) return false;
    const playerVec = new THREE.Vector3(
      playerPosition.x,
      playerPosition.y,
      playerPosition.z
    );
    const distance = playerVec.distanceTo(paintingWorldPosition.current);
    return distance <= INTERACTION_DISTANCE_LIMIT;
  };

  useLayoutEffect(() => {
    if (paintingRef.current) {
      paintingRef.current.getWorldPosition(paintingWorldPosition.current);
    }
  }, [playerPosition]);

  return (
    <group ref={paintingRef} position={data.position} rotation={data.rotation}>
      <primitive
        object={clonedScene}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (isPlayerClose()) {
            setIsHovered(true);
            setHoverInfo({ data, x: e.clientX, y: e.clientY });
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerOut={() => {
          setIsHovered(false);
          setHoverInfo(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (isPlayerClose()) onPaintingClick(data);
        }}
      />
    </group>
  );
}
