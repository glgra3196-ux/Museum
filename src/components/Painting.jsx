import { useRef, useLayoutEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Atur jarak maksimal untuk hover dan klik di sini (dalam meter)
const INTERACTION_DISTANCE_LIMIT = 1;

export function Painting({
  data,
  onPaintingClick,
  setHoverInfo,
  playerPosition, // 1. Terima prop baru: posisi player
}) {
  const { nodes } = useGLTF(data.modelUrl);
  const paintingRef = useRef();
  const paintingWorldPosition = useRef(new THREE.Vector3());

  // 2. Hook ini akan mengambil posisi 3D dari lukisan saat pertama kali dimuat
  useLayoutEffect(() => {
    if (paintingRef.current) {
      paintingRef.current.getWorldPosition(paintingWorldPosition.current);
    }
  }, []);

  // 3. Fungsi untuk mengecek jarak antara player dan lukisan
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

  return (
    // 4. PENTING: Grup ini harus memiliki ref, position, dan rotation
    // agar kita bisa mendapatkan posisi lukisan yang akurat di dunia 3D.
    <group ref={paintingRef} position={data.position} rotation={data.rotation}>
      <primitive
        object={nodes.Scene}
        onPointerOver={(e) => {
          // 5. Hanya jalankan event jika player berada di dekat lukisan
          if (isPlayerClose()) {
            e.stopPropagation();
            setHoverInfo({ data: data, x: e.clientX, y: e.clientY });
            document.body.style.cursor = 'pointer'; // Beri feedback visual
          }
        }}
        onPointerOut={() => {
          // Selalu sembunyikan tooltip dan kembalikan cursor saat mouse pergi
          setHoverInfo(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          // 6. Hanya jalankan event jika player berada di dekat lukisan
          if (isPlayerClose()) {
            e.stopPropagation();
            onPaintingClick(data);
          }
        }}
      />
    </group>
  );
}
