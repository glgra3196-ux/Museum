import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';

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
  const cameraEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const sensitivity = 0.002;
  const isDragging = useRef(false);
  const keys = useRef({ w: false, a: false, s: false, d: false });

  useEffect(() => {
    const handleKey = (e) => {
      const isDown = e.type === 'keydown';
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
        cameraEuler.current.y -= e.movementX * sensitivity;
        cameraEuler.current.x -= e.movementY * sensitivity;
        cameraEuler.current.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, cameraEuler.current.x)
        );
      }
    };

    const handleMouseDown = (e) => {
      if (e.button === 0) isDragging.current = true;
    };
    const handleMouseUp = (e) => {
      if (e.button === 0) isDragging.current = false;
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

  useFrame(() => {
    if (!bodyRef.current) return;

    if (!hasInitialized.current) {
      bodyRef.current.setTranslation(
        { x: position[0], y: position[1], z: position[2] },
        true
      );
      hasInitialized.current = true;
    }

    if (!controlsEnabled) {
      bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      return;
    }

    camera.quaternion.setFromEuler(cameraEuler.current);
    camera.updateMatrixWorld();

    const vel = bodyRef.current.linvel();
    frontVector.set(0, 0, (keys.current.s ? 1 : 0) - (keys.current.w ? 1 : 0));
    sideVector.set((keys.current.a ? 1 : 0) - (keys.current.d ? 1 : 0), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(speed)
      .applyEuler(new THREE.Euler(0, cameraEuler.current.y, 0));

    bodyRef.current.setLinvel(
      { x: direction.x, y: vel.y, z: direction.z },
      true
    );

    const playerPosition = bodyRef.current.translation();
    const currentPos = camera.position;
    const newPos = {
      x: playerPosition.x,
      y: playerPosition.y + 1.5,
      z: playerPosition.z,
    };

    const threshold = 0.01;
    if (
      Math.abs(currentPos.x - newPos.x) > threshold ||
      Math.abs(currentPos.y - newPos.y) > threshold ||
      Math.abs(currentPos.z - newPos.z) > threshold
    ) {
      camera.position.set(newPos.x, newPos.y, newPos.z);
    }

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
      type='dynamic'
      mass={1}
      friction={1.2}
      restitution={0}
      linearDamping={4.0}
      angularDamping={2.0}
      lockRotations
      canSleep={false}
    >
      <CapsuleCollider args={[0.5, 0.3]} />
    </RigidBody>
  );
}
