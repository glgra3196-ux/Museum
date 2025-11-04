import React, { useState, useEffect } from 'react';
import SlideShow from './SlideShow.jsx';

/**
 * Komponen ini bertugas:
 * 1. Mengambil data slide dari file '/data/slide.json'.
 * 2. Me-render komponen SlideShow.
 */
export default function SlideShowManager({ setHoverInfo, onSlideClick }) {
  const [slideData, setSlideData] = useState(null);
  const [error, setError] = useState(null);

  // Ambil data dari slide.json saat komponen di-mount
  useEffect(() => {
    fetch('/data/slide.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Gagal memuat JSON: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        setSlideData(data);
      })
      .catch((err) => {
        console.error('Error mengambil /data/slide.json:', err);
        setError(err.message);
      });
  }, []);

  if (error) {
    console.error(`SlideShowManager Error: ${error}`);
    return null;
  }

  if (!slideData) {
    return null; // Loading
  }

  // Render SlideShow dengan data dari JSON
  return slideData.map((slideItem, index) => (
    <SlideShow
      key={slideItem.id}
      slides={slideItem.slides || []}
      modelSrc={slideItem.modelurl}
      data={{
        id: slideItem.id,
        title: 'Slideshow',
        artist: slideItem.artist,
        year: slideItem.year,
        slides: slideItem.slides,
        projects: [slideItem], // Pass only this specific slideshow for modal viewing
        currentIndex: 0, // Always show this slideshow as the current one
      }}
      setHoverInfo={setHoverInfo}
      onSlideClick={onSlideClick}
    />
  ));
}
