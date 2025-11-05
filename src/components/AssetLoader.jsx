import { useState, useEffect } from 'react';
import { useGLTF, useTexture, useVideoTexture } from '@react-three/drei';

// Preloads all assets from JSON data files for loading screen progress tracking
export function AssetLoader({ onProgressUpdate }) {
  const [totalAssets, setTotalAssets] = useState(0);
  const [loadedAssets, setLoadedAssets] = useState(0);

  useEffect(() => {
    const loadAssets = async () => {
      try {
        const [modelsRes, paintingsRes, videosRes, slidesRes] =
          await Promise.all([
            fetch('/data/models.json'),
            fetch('/data/paintings.json'),
            fetch('/data/videos.json'),
            fetch('/data/slide.json'),
          ]);

        const [modelsData, paintingsData, videosData, slidesData] =
          await Promise.all([
            modelsRes.json(),
            paintingsRes.json(),
            videosRes.json(),
            slidesRes.json(),
          ]);

        const modelPaths = [
          ...modelsData.visuals.map((v) => v.path),
          modelsData.collider.path,
        ];
        const paintingPaths = paintingsData.map((p) => p.modelUrl);
        const videoPaths = videosData.map((v) => ({
          model: v.modelUrl,
          video: v.videoUrl,
        }));
        const slidePaths = slidesData.flatMap((s) => [
          s.modelurl,
          ...s.slides.map((sl) => sl.slideurl),
        ]);

        const allAssets = [
          ...modelPaths,
          ...paintingPaths,
          ...videoPaths.map((v) => v.model),
          ...videoPaths.map((v) => v.video),
          ...slidePaths,
        ];

        setTotalAssets(allAssets.length);

        const preloadPromises = [];
        const gltfPaths = [
          ...modelPaths,
          ...paintingPaths,
          ...videoPaths.map((v) => v.model),
          ...slidePaths.filter(
            (p) => p.endsWith('.glb') || p.endsWith('.gltf')
          ),
        ];

        gltfPaths.forEach((path) => {
          preloadPromises.push(
            new Promise((resolve) => {
              useGLTF.preload(path);
              setLoadedAssets((prev) => {
                const newCount = prev + 1;
                onProgressUpdate((newCount / allAssets.length) * 100);
                return newCount;
              });
              resolve();
            })
          );
        });

        const texturePaths = [
          ...paintingsData.map((p) => p.imageUrl),
          ...slidePaths.filter(
            (p) =>
              p.endsWith('.webp') || p.endsWith('.jpg') || p.endsWith('.png')
          ),
        ];

        texturePaths.forEach((path) => {
          preloadPromises.push(
            new Promise((resolve) => {
              useTexture.preload(path);
              setLoadedAssets((prev) => {
                const newCount = prev + 1;
                onProgressUpdate((newCount / allAssets.length) * 100);
                return newCount;
              });
              resolve();
            })
          );
        });

        videoPaths.forEach(({ video }) => {
          preloadPromises.push(
            new Promise((resolve) => {
              useVideoTexture.preload(video);
              setLoadedAssets((prev) => {
                const newCount = prev + 1;
                onProgressUpdate((newCount / allAssets.length) * 100);
                return newCount;
              });
              resolve();
            })
          );
        });

        await Promise.all(preloadPromises);
      } catch (error) {
        console.error('Asset loading error:', error);
        onProgressUpdate(100);
      }
    };

    loadAssets();
  }, [onProgressUpdate]);

  return null;
}
