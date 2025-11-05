import { useGLTF } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { Suspense, useEffect, useState } from 'react';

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
  return scene ? (
    <RigidBody type='fixed' colliders='trimesh'>
      <primitive object={scene} raycast={() => null} />
    </RigidBody>
  ) : null;
}

function ModelCollection({ scale = 1 }) {
  const [modelsData, setModelsData] = useState(null);

  useEffect(() => {
    fetch('/data/models.json')
      .then((res) => res.json())
      .then(setModelsData);
  }, []);

  if (!modelsData) return null;

  return (
    <group scale={scale}>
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
