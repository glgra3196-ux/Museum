// src/components/PlayerController.jsx

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';

// Vektor untuk pergerakan
const direction = new THREE.Vector3();
const frontVector = new THREE.Vector3();
const sideVector = new THREE.Vector3();

export default function PlayerController({
  speed = 5,
  position = [0, 2, 10],
  controlsEnabled,
  onPositionChange,
}) {
  const { camera } = useThree();
  const bodyRef = useRef();
  const hasInitialized = useRef(false);

  // Ref untuk menyimpan rotasi kamera
  const cameraEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const sensitivity = 0.002;

  // Ref untuk melacak apakah mouse sedang di-drag
  const isDragging = useRef(false);

  // State keyboard
  const keys = useRef({ w: false, a: false, s: false, d: false });

  // --- LOGIKA INPUT KEYBOARD & MOUSE ---
  useEffect(() => {
    const handleKey = (e) => {
      const isDown = e.type === 'keydown';
      // Prevent default untuk menghindari konflik dengan browser
      if (
        [
          'KeyW',
          'KeyA',
          'KeyS',
          'KeyD',
          'ArrowUp',
          'ArrowLeft',
          'ArrowDown',
          'ArrowRight',
        ].includes(e.code)
      ) {
        e.preventDefault();
      }
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.w = isDown;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.a = isDown;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.s = isDown;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.d = isDown;
          break;
      }
    };

    const handleMouseMove = (e) => {
      if (isDragging.current) {
        const { movementX, movementY } = e;
        cameraEuler.current.y -= movementX * sensitivity;
        cameraEuler.current.x -= movementY * sensitivity;

        // Batasi rotasi vertikal
        cameraEuler.current.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, cameraEuler.current.x)
        );
      }
    };

    const handleMouseDown = (e) => {
      if (e.button === 0) {
        isDragging.current = true;
      }
    };

    const handleMouseUp = (e) => {
      if (e.button === 0) {
        isDragging.current = false;
      }
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('keyup', handleKey);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('keyup', handleKey);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // --- FRAME LOOP UTAMA ---
  useFrame(() => {
    if (!bodyRef.current) return;

    // Inisialisasi posisi awal
    if (!hasInitialized.current) {
      bodyRef.current.setTranslation(
        { x: position[0], y: position[1], z: position[2] },
        true
      );
      hasInitialized.current = true;
    }

    if (!controlsEnabled) {
      // Menghentikan pergerakan player
      bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      return; // Langsung keluar dari loop
    }

    // 1. Terapkan rotasi dari mouse ke kamera
    camera.quaternion.setFromEuler(cameraEuler.current);

    // 2. Logika Pergerakan Player
    const vel = bodyRef.current.linvel();

    // PERBAIKAN: Arah front/back yang benar
    // W (forward) = nilai negatif, S (backward) = nilai positif
    frontVector.set(0, 0, (keys.current.s ? 1 : 0) - (keys.current.w ? 1 : 0));

    // A (left) = nilai positif, D (right) = nilai negatif
    sideVector.set((keys.current.a ? 1 : 0) - (keys.current.d ? 1 : 0), 0, 0);

    // Gabungkan vektor gerakan
    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(speed)
      .applyEuler(new THREE.Euler(0, cameraEuler.current.y, 0)); // Hanya rotasi Y

    // Set velocity dengan physics body
    bodyRef.current.setLinvel(
      { x: direction.x, y: vel.y, z: direction.z },
      true
    );

    // 3. Update posisi kamera (First Person View)
    const playerPosition = bodyRef.current.translation();

    // Optimasi: Update kamera hanya jika posisi berubah signifikan untuk mengurangi jitter
    const currentPos = camera.position;
    const newPos = {
      x: playerPosition.x,
      y: playerPosition.y + 1.5,
      z: playerPosition.z,
    };

    // Threshold kecil untuk menghindari update yang terlalu sering
    const threshold = 0.01;
    if (
      Math.abs(currentPos.x - newPos.x) > threshold ||
      Math.abs(currentPos.y - newPos.y) > threshold ||
      Math.abs(currentPos.z - newPos.z) > threshold
    ) {
      camera.position.set(newPos.x, newPos.y, newPos.z);
    }

    // Panggil callback onPositionChange jika ada
    if (onPositionChange) {
      onPositionChange({
        x: playerPosition.x,
        y: playerPosition.y,
        z: playerPosition.z,
      });
    }
  });

  return (
    <RigidBody
      ref={bodyRef}
      position={position}
      type='dynamic' // PERBAIKAN: Harus 'dynamic' bukan 'capsule'
      mass={1}
      friction={0.8}
      restitution={0}
      linearDamping={2.5}
      angularDamping={1.0}
      lockRotations={true} // Penting: Agar player tidak jatuh/berputar
      canSleep={false}
    >
      {/* PERBAIKAN: args untuk CapsuleCollider = [halfHeight, radius] */}
      <CapsuleCollider args={[0.5, 0.3]} />
    </RigidBody>
  );
}
