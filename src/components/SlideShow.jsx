import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useTexture, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Komponen ini memuat model GLTF dan slideshow gambar,
 * lalu menerapkan gambar sebagai tekstur ke mesh PERTAMA yang ditemukannya.
 * Slideshow auto-play dengan interval.
 */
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

  // Auto-play slideshow
  useEffect(() => {
    if (slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  // Load current slide texture
  const currentSlideUrl = slides[currentSlideIndex]?.slideurl || '';
  const texture = useTexture(currentSlideUrl);

  // Pastikan texture di-flip dengan benar sesuai UV map
  useMemo(() => {
    texture.flipY = false;
  }, [texture]);

  // Buat material slide
  const slideMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        emissive: new THREE.Color(0xffffff), // Buat layar menyala
        emissiveMap: texture,
        emissiveIntensity: 0.5,
        side: THREE.FrontSide,
      }),
    [texture]
  );

  // Muat model GLTF
  const { scene } = useGLTF(modelSrc);

  // Kloning scene
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // Terapkan material ke mesh pertama
  useMemo(() => {
    if (!clonedScene) return;

    let targetMesh = null;

    clonedScene.traverse((child) => {
      if (child.isMesh && !targetMesh) {
        targetMesh = child;
      }
    });

    if (targetMesh) {
      targetMesh.material = slideMaterial;
    } else {
      console.warn(`Tidak ada mesh yang ditemukan di ${modelSrc}`);
    }
  }, [clonedScene, slideMaterial, modelSrc]);

  return (
    <group ref={groupRef}>
      <primitive
        object={clonedScene}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverInfo({ data: data, x: e.clientX, y: e.clientY });
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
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
