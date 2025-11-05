import React, { useState, useEffect, useRef } from 'react';
import { Maximize2, X } from 'lucide-react';

export function VideoCard({ data, onClose }) {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (data) setTimeout(() => setIsVisible(true), 10);
  }, [data]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 800);
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen();
      }
    }
  };

  if (!data) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Julius+Sans+One&family=Merriweather:ital,wght@1,700&family=Inter:wght@400&display=swap');
        .title-font { font-family: 'Julius Sans One', sans-serif; }
        .leonardo-font { font-family: 'Merriweather', serif; font-weight: 700; font-style: italic; letter-spacing: -2px; }
        .body-font { font-family: 'Inter', sans-serif; font-weight: 400; }
      `}</style>
      <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
        <div
          className={`fixed inset-0 bg-black/20 backdrop-blur-xl transition-all duration-800 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={handleClose}
        />
        <div
          className={`relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden z-10 transition-all duration-500 ease-out ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className='relative p-2'>
            <video
              ref={videoRef}
              src={data.videoUrl}
              className='w-full h-64 rounded-t-2xl object-cover'
              autoPlay
              muted
              loop
            />
            <button
              onClick={handleFullscreen}
              className='absolute top-6 left-6 z-10 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-xl bg-white bg-opacity-20 border border-gray-200 hover:bg-white transition-colors'
              aria-label='Fullscreen'
            >
              <Maximize2 className='h-5 w-5 text-gray-200' />
            </button>
            <button
              onClick={handleClose}
              className='absolute top-6 right-6 z-10 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-xl bg-white bg-opacity-20 border border-gray-200 hover:bg-white transition-colors'
            >
              <X className='h-5 w-5 text-gray-200' />
            </button>
          </div>
          <div className='p-8 md:p-10'>
            <div>
              <div className='text-sm text-gray-500 mb-2 body-font'>
                {data.year}
              </div>
              <h2
                className='title-font text-gray-900 tracking-wide mb-8 uppercase whitespace-pre-line'
                style={{ fontSize: '36px', lineHeight: '1.2' }}
              >
                {data.title}
              </h2>
              <p className='body-font text-gray-700 text-sm leading-relaxed mb-8'>
                {data.description}
              </p>
            </div>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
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
