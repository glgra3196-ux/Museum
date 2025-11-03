import React, { useState, useEffect, useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

// Komponen untuk modal UI 2D
export function VideoCard({ data, onClose }) {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (data) {
      // Trigger animation after mount
      setTimeout(() => setIsVisible(true), 10);
    }
  }, [data]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 800); // Wait for animation to complete
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      // Cek berbagai implementasi browser untuk fullscreen
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        /* Safari */
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        /* IE11 */
        videoRef.current.msRequestFullscreen();
      }
    }
  };
  // ------------------------------------

  // Jangan render apapun jika 'data' adalah null (dari snippet baru)
  if (!data) {
    return null;
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Julius+Sans+One&family=Merriweather:ital,wght@1,700&family=Inter:wght@400&display=swap');
        
        .title-font {
          font-family: 'Julius Sans One', sans-serif;
        }
        
        .leonardo-font {
          font-family: 'Merriweather', serif;
          font-weight: 700;
          font-style: italic;
          letter-spacing: -2px;
        }
        
        .body-font {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
        }
      `}</style>

      <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
        {/* Backdrop dengan blur dan transisi (dari snippet baru) */}
        <div
          className={`fixed inset-0 bg-black/20 backdrop-blur-xl transition-all duration-800 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={handleClose}
          aria-hidden='true'
        />

        {/* Konten Modal dengan scale animation (dari snippet baru) */}
        <div
          className={`relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden z-10 transition-all duration-500 ease-out ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          {/* Layout "Gambar di atas" (dari file lama) */}
          <div className='relative'>
            {/* Video Section (tanpa controls) */}
            <video
              ref={videoRef}
              src={data.videoUrl}
              className='w-full h-64 rounded-t-3xl object-cover'
              autoPlay
              muted
              loop
              // 'controls' dihilangkan sesuai permintaan sebelumnya
            />

            {/* Gradasi Putih untuk Efek Blend (dari file lama) */}
            <div className='absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent pointer-events-none mt-2'></div>

            <button
              onClick={handleFullscreen}
              className='absolute top-6 left-6 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white bg-opacity-70 border border-gray-300 hover:bg-white transition-colors'
              aria-label='Fullscreen'
            >
              {/* Mengganti SVG dengan ikon Lucide */}
              <Maximize2 className='h-5 w-5 text-gray-600' />
            </button>
            {/* ------------------------------------------- */}

            {/* Close Button (SVG dari snippet baru) */}
            <button
              onClick={handleClose}
              className='absolute top-6 right-6 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white bg-opacity-70 border border-gray-300 hover:bg-white transition-colors'
            >
              {/* Mengganti SVG dengan ikon Lucide */}
              <X className='h-5 w-5 text-gray-600' />
            </button>
          </div>

          {/* Content Section (Layout dari file lama, data dari props) */}
          <div className='p-8 md:p-10'>
            {/* Header */}
            <div>
              <div className='text-sm text-gray-500 mb-2 body-font'>
                {data.year}
              </div>
              <h2
                className='title-font text-gray-900 tracking-wide mb-8 uppercase whitespace-pre-line' // whitespace-pre-line untuk menghargai \n
                style={{ fontSize: '36px', lineHeight: '1.2' }}
              >
                {data.title}
              </h2>

              {/* Description */}
              <p className='body-font text-gray-700 text-sm leading-relaxed mb-8'>
                {data.description}
              </p>
            </div>

            {/* Footer (Layout dari file lama, data dari props) */}
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 bg-blue-500 rounded-full'></div>{' '}
                {/* Menyesuaikan dengan style terakhir */}
                <span className='text-sm text-gray-700 body-font'>
                  {data.medium || 'Motion Picture'}
                </span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-sm text-gray-700 body-font'>Art By</span>
                <span className='text-2xl leonardo-font'>
                  {data.artist || 'Unknown'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
