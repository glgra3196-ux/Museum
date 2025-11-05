import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useTexture, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function SlideShow({
  slides,
  modelSrc,
  data,
  setHoverInfo,
  onSlideClick,
  ...props
}) {
  const groupRef = useRef();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const currentSlideUrl = slides[currentSlideIndex]?.slideurl || '';
  const texture = useTexture(currentSlideUrl);

  useMemo(() => {
    texture.flipY = false;
  }, [texture]);

  const slideMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: texture,
        emissiveIntensity: isHovered ? 0.8 : 0.5,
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
    if (targetMesh) targetMesh.material = slideMaterial;
  }, [clonedScene, slideMaterial, modelSrc]);

  return (
    <group ref={groupRef}>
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
          onSlideClick(data);
        }}
        {...props}
      />
    </group>
  );
}
