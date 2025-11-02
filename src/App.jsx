import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, useProgress, Grid } from '@react-three/drei';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { ACESFilmicToneMapping, SRGBColorSpace } from 'three';

// Import komponen-komponen aplikasi Anda
import { LoadingScreen } from './components/LoadingScreen';
import ModelCollection from './components/ModelCollection';
import ErrorBoundary from './components/ErrorBoundary';
import { PaintingsManager } from './components/PaintingsManager';
import { PaintingCard } from './components/PaintingCard';
import { TooltipCard } from './components/TooltipCard';
import PlayerController from './components/PlayerController';
import VideoPlayerManager from './components/VideoPlayerManager';

function LoadingManager({ setProgress, setReady }) {
  const { progress } = useProgress();
  useEffect(() => {
    setProgress(progress);
    if (progress >= 100) {
      setTimeout(() => setReady(true), 500);
    }
  }, [progress, setProgress, setReady]);
  return null;
}

function App() {
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  const [paintingsData, setPaintingsData] = useState([]);
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [hoverInfo, setHoverInfo] = useState(null);
  const [playerPosition, setPlayerPosition] = useState({ x: 24.5, y: 2, z: -44 });
  const [showRespawnButton, setShowRespawnButton] = useState(false);

  useEffect(() => {
    fetch('/data/paintings.json')
      .then((res) => res.json())
      .then((data) => setPaintingsData(data));
  }, []);

  // Fungsi respawn player
  const handleRespawn = () => {
    setPlayerPosition({ x: 0, y: 5, z: 10 }); // Reset ke posisi spawn awal
    setShowRespawnButton(false); // Sembunyikan tombol respawn
  };

  // Tampilkan tombol respawn jika player jatuh terlalu rendah
  useEffect(() => {
    if (playerPosition.y < -10) {
      setShowRespawnButton(true);
    } else {
      setShowRespawnButton(false);
    }
  }, [playerPosition.y]);

  const modelScale = 1;

  return (
    <ErrorBoundary>
      <div
        style={{
          position: 'relative',
          width: '100vw',
          height: '100vh',
          backgroundColor: '#111',
        }}
      >
        <Canvas
          camera={{ fov: 60, position: [0, 2, 18] }}
          shadows={false}
          gl={{
            antialias: false,
            toneMapping: ACESFilmicToneMapping,
            outputEncoding: SRGBColorSpace,
          }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <LoadingManager setProgress={setProgress} setReady={setReady} />
            <Environment preset='forest' />
            <ambientLight intensity={0.8} />

            {/* Grid helper untuk visualisasi bidang XZ (lantai) */}
            {/* <Grid
              position={[0, 0.01, 0]} // Sedikit di atas 0 untuk menghindari tumpang tindih visual
              args={[100, 100]} // Ukuran total grid (100x100 unit)
              cellSize={1} // Ukuran setiap kotak di grid (1x1 unit)
              cellColor={'#6f6f6f'}
              sectionSize={10} // Membuat garis lebih tebal setiap 10 unit
              sectionColor={'#ffffff'}
              fadeDistance={50} // Jarak di mana grid akan mulai memudar
              fadeStrength={1}
              infiniteGrid // Membuat grid terlihat tak terbatas
            /> */}
            {/* Axes helper untuk menunjukkan sumbu X, Y, Z */}
            {/* <axesHelper args={[5]} position={[0, 0.05, 0]} /> */}

            <Physics gravity={[0, -30, 0]} timeStep='vary'>
              {/* --- PENAMBAHAN COLLIDER UNTUK LANTAI --- */}
              <RigidBody type='fixed'>
                {/* Collider ini berbentuk balok tipis yang sangat lebar untuk dijadikan lantai. */}
                {/* Posisinya sedikit di bawah 0 agar permukaan atasnya pas di y=0. */}
                <CuboidCollider args={[100, 1, 100]} position={[0, -1, 0]} />
              </RigidBody>
              {/* --- AKHIR PENAMBAHAN --- */}

              <ModelCollection scale={modelScale} />

              {ready && started && (
                <>
                  {/* Player sekarang akan mendarat di collider lantai saat spawn */}
                  <PlayerController
                    position={[
                      playerPosition.x,
                      playerPosition.y,
                      playerPosition.z,
                    ]}
                    speed={5}
                    onPositionChange={setPlayerPosition}
                    // Prop baru untuk menonaktifkan kontrol saat pop-up muncul.
                    // Kontrol hanya aktif jika tidak ada lukisan yang dipilih (selectedPainting === null).
                    controlsEnabled={selectedPainting === null}
                  />

                  <PaintingsManager
                    paintingsData={paintingsData}
                    onPaintingClick={setSelectedPainting}
                    setHoverInfo={setHoverInfo}
                    playerPosition={playerPosition}
                  />

                  <VideoPlayerManager />
                </>
              )}
            </Physics>
          </Suspense>
        </Canvas>

        <LoadingScreen
          started={started}
          ready={ready}
          onStart={() => setStarted(true)}
          progress={progress}
        />
        <PaintingCard
          data={selectedPainting}
          onClose={() => setSelectedPainting(null)}
        />
        <TooltipCard info={hoverInfo} />

        {/* Tombol Respawn */}
        {showRespawnButton && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: 'white',
              padding: '20px',
              borderRadius: '10px',
              textAlign: 'center',
              zIndex: 1000,
            }}
          >
            <p>Anda terjatuh! Klik untuk respawn.</p>
            <button
              onClick={handleRespawn}
              style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
              }}
            >
              Respawn
            </button>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
