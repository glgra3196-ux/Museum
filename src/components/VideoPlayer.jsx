import React, { useMemo, useRef, useState } from 'react';
import { useVideoTexture, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function VideoPlayer({
  videoSrc,
  modelSrc,
  data,
  setHoverInfo,
  onVideoClick,
  ...props
}) {
  const videoRef = useRef();
  const [isHovered, setIsHovered] = useState(false);

  const texture = useVideoTexture(videoSrc, {
    autoplay: true,
    loop: true,
    muted: true,
    playsInline: true,
  });
  texture.flipY = false;

  const videoMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: texture,
        emissiveIntensity: isHovered ? 1.5 : 1,
        side: THREE.FrontSide,
      }),
    [texture, isHovered]
  );

  const { scene } = useGLTF(modelSrc);
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useMemo(() => {
    if (!clonedScene) return;
    let targetMesh = null;
    clonedScene.traverse((child) => {
      if (child.isMesh && !targetMesh) targetMesh = child;
    });
    if (targetMesh) targetMesh.material = videoMaterial;
  }, [clonedScene, videoMaterial, modelSrc]);

  return (
    <group ref={videoRef}>
      <primitive
        object={clonedScene}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
          setHoverInfo({ data, x: e.clientX, y: e.clientY });
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setIsHovered(false);
          setHoverInfo(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onVideoClick(data);
        }}
        {...props}
      />
    </group>
  );
}
