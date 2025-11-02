import {
  EffectComposer,
  SMAA,
  Bloom,
  BrightnessContrast,
  HueSaturation,
  DepthOfField,
  Noise,
  Vignette,
  ChromaticAberration,
  LUT,
} from '@react-three/postprocessing';
import { BlendFunction, LUTCubeLoader } from 'postprocessing';
import { useLoader } from '@react-three/fiber';
import { useEffect, useState } from 'react';

export default function PostProcessingEffects() {
  const [lut, setLut] = useState(null);
  useEffect(() => {
    const loader = new LUTCubeLoader();
    loader.load('Lut/Hope.cube', (loadedTexture) => {
      setLut(loadedTexture);
    });
  }, []);
  return (
    <EffectComposer>
      <SMAA />
      <ChromaticAberration
        blendFunction={BlendFunction.ADD} // blend mode
        offset={[0.0012, 0.0012]}
        opacity={0.5} // color offset
      />
      <DepthOfField
        focusDistance={1}
        focalLength={0.02}
        bokehScale={2}
        height={480}
      />
      <Bloom
        intensity={0.2}
        kernelSize={3}
        luminanceThreshold={0.5}
        luminanceSmoothing={0.4}
      />
      <HueSaturation saturation={0.08} />
      <Noise opacity={0.06} />
      <Vignette eskil={false} offset={0.3} darkness={0.5} />
      <LUT lut={lut} blendFunction={BlendFunction.NORMAL} opacity={0.05} />
    </EffectComposer>
  );
}
