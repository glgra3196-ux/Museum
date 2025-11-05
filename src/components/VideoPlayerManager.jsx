import React, { useState, useEffect } from 'react';
import VideoPlayer from './VideoPlayer.jsx';

export default function VideoPlayerManager({ setHoverInfo, onVideoClick }) {
  const [videosData, setVideosData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/data/videos.json')
      .then((res) => {
        if (!res.ok)
          throw new Error(
            `Failed to load JSON: ${res.status} ${res.statusText}`
          );
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setVideosData(data);
        } else {
          throw new Error('Invalid JSON format.');
        }
      })
      .catch((err) => {
        console.error('VideoPlayerManager Error:', err);
        setError(err.message);
      });
  }, []);

  if (error) return null;

  return (
    <>
      {videosData.map((video) => (
        <VideoPlayer
          key={video.id}
          videoSrc={video.videoUrl}
          modelSrc={video.modelUrl}
          data={video}
          setHoverInfo={setHoverInfo}
          onVideoClick={onVideoClick}
        />
      ))}
    </>
  );
}
