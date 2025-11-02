import React, { useState, useEffect } from 'react';
import VideoPlayer from './VideoPlayer.jsx';

/**
 * Komponen ini bertugas:
 * 1. Mengambil data video dari file '/data/videos.json'.
 * 2. Me-render satu komponen VideoPlayer untuk setiap item video di dalam JSON.
 */
export default function VideoPlayerManager({ setHoverInfo, onVideoClick }) {
  const [videosData, setVideosData] = useState([]);
  const [error, setError] = useState(null);

  // 1. Ambil data dari videos.json saat komponen di-mount
  useEffect(() => {
    // Path '/data/videos.json' diambil dari screenshot Anda
    fetch('/data/videos.json')
      .then((res) => {
        if (!res.ok) {
          // Tangani jika file tidak ditemukan atau ada error server
          throw new Error(`Gagal memuat JSON: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        // Pastikan data yang diterima adalah array
        if (Array.isArray(data)) {
          setVideosData(data);
        } else {
          console.error('Format data JSON tidak valid, diharapkan array.');
          throw new Error('Format data JSON tidak valid.');
        }
      })
      .catch((err) => {
        console.error('Error mengambil /data/videos.json:', err);
        setError(err.message);
      });
  }, []); // Tanda [] berarti useEffect ini hanya dijalankan sekali saat mount

  if (error) {
    // Jika ada error, kita log di konsol tapi tidak merusak scene
    console.error(`VideoPlayerManager Error: ${error}`);
    return null; // Tidak merender apa-apa jika gagal
  }

  // 2. Render satu komponen VideoPlayer untuk setiap item di videosData
  return (
    <>
      {videosData.map((video) => (
        <VideoPlayer
          key={video.id} // Kunci unik, penting untuk React
          videoSrc={video.videoUrl} // Diambil dari JSON
          modelSrc={video.modelUrl} // Diambil dari JSON
          data={video}
          setHoverInfo={setHoverInfo}
          onVideoClick={onVideoClick}
          // 'meshName' tidak kita set, jadi VideoPlayer akan pakai default (mesh pertama)

          // 'position', 'rotation', 'scale' juga tidak kita set.
          // Ini sesuai permintaan Anda: "posisinya biarin default dari meshnya aja"
          // Ini akan menggunakan posisi, rotasi, dan skala dari file GLTF aslinya.
        />
      ))}
    </>
  );
}
