import React, { useMemo, useRef, useLayoutEffect } from 'react';
import { useVideoTexture, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Komponen ini memuat model GLTF dan video,
 * lalu menerapkan video sebagai tekstur ke mesh PERTAMA yang ditemukannya.
 */
export default function VideoPlayer({
  videoSrc,
  modelSrc,
  data,
  setHoverInfo,
  onVideoClick,
  ...props
}) {
  const videoRef = useRef();

  // 1. Muat tekstur video
  const texture = useVideoTexture(videoSrc, {
    autoplay: true,
    loop: true,
    muted: true, // Video harus muted untuk autoplay di browser modern
    playsInline: true,
  });
  // Pastikan video di-flip dengan benar sesuai UV map Anda
  texture.flipY = false;

  // 2. Buat material video
  const videoMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        emissive: new THREE.Color(0xffffff), // Buat layar menyala
        emissiveMap: texture,
        emissiveIntensity: 1,
        side: THREE.FrontSide, // Hanya render di bagian depan
      }),
    [texture]
  );

  // 3. Muat model GLTF
  const { scene } = useGLTF(modelSrc);

  // 4. Kloning scene (penting agar tidak mengubah cache)
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // 5. Logika utama: Terapkan material ke mesh PERTAMA
  useMemo(() => {
    if (!clonedScene) return;

    let targetMesh = null;

    // Cari mesh pertama yang ditemukan
    clonedScene.traverse((child) => {
      if (child.isMesh && !targetMesh) {
        targetMesh = child;
      }
    });

    // Terapkan material jika mesh ditemukan
    if (targetMesh) {
      targetMesh.material = videoMaterial;
    } else {
      console.warn(`Tidak ada mesh yang ditemukan di ${modelSrc}`);
    }
  }, [clonedScene, videoMaterial, modelSrc]);

  // 6. Render model yang sudah dimodifikasi
  return (
    <group ref={videoRef}>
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
          onVideoClick(data);
        }}
        {...props}
      />
    </group>
  );
}
