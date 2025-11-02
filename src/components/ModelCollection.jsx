import { useGLTF } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { Suspense, useEffect, useState } from 'react';

// --- Sub-Komponen ---

function VisualModel({ path }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} />;
}

function Collider({ path }) {
  const { scene } = useGLTF(path);
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) child.visible = false;
      });
    }
  }, [scene]);

  if (!scene) return null;

  return (
    <RigidBody type='fixed' colliders='trimesh'>
      <primitive object={scene} raycast={() => null} />
    </RigidBody>
  );
}

// --- Komponen Utama ---

function ModelCollection({ scale = 1 }) {
  const [modelsData, setModelsData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('/data/models.json');
      const data = await response.json();
      // Preload tetap penting untuk memulai download lebih awal
      data.visuals.forEach((model) => useGLTF.preload(model.path));
      useGLTF.preload(data.collider.path);
      setModelsData(data);
    }
    fetchData();
  }, []);

  if (!modelsData) return null;

  return (
    <group scale={scale}>
      {/* Suspense di sini akan ditangkap oleh useProgress di App.jsx */}
      <Suspense fallback={null}>
        {modelsData.visuals.map((model) => (
          <VisualModel key={model.name} path={model.path} />
        ))}
        <Collider path={modelsData.collider.path} />
      </Suspense>
    </group>
  );
}

export default ModelCollection;
