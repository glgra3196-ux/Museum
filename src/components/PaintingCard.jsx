import React, { useState, useEffect } from 'react';

// Komponen untuk modal UI 2D
export function PaintingCard({ data, onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (data) {
      // Trigger animation after mount
      setTimeout(() => setIsVisible(true), 10);
    }
  }, [data]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for animation to complete
  };

  if (!data) return null;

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
        {/* Backdrop dengan blur dan transisi */}
        <div
          className={`fixed inset-0 bg-black/20 backdrop-blur-xl transition-all duration-800 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={handleClose}
          aria-hidden='true'
        />

        {/* Konten Modal dengan scale animation */}
        <div
          className={`relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl overflow-hidden z-10 transition-all duration-500 ease-out ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className='absolute top-6 right-6 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-300 hover:bg-gray-100 transition-colors'
          >
            <svg
              className='h-5 w-5 text-gray-600'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>

          <div className='flex flex-col md:flex-row'>
            {/* Image Section */}
            <div className='md:w-5/12 bg-gradient-to-br from-amber-100 to-amber-50 p-8 flex items-center justify-center'>
              <div className='w-full max-w-sm'>
                <img
                  src={data.imageUrl}
                  alt={data.title}
                  className='w-full h-auto rounded-lg shadow-lg object-cover'
                />
              </div>
            </div>

            {/* Content Section */}
            <div className='md:w-7/12 p-8 md:p-12 flex flex-col justify-between'>
              {/* Header */}
              <div>
                <div className='text-sm text-gray-500 mb-2 body-font'>
                  {data.year}
                </div>
                <h2
                  className='title-font text-gray-900 tracking-wide mb-8 uppercase'
                  style={{ fontSize: '36px', lineHeight: '1.2' }}
                >
                  {data.title}
                </h2>

                {/* Description */}
                <p className='body-font text-gray-700 text-sm leading-relaxed mb-8'>
                  {data.description}
                </p>
              </div>

              {/* Footer */}
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <div className='w-3 h-3 bg-yellow-400 rounded-full'></div>
                  <span className='text-sm text-gray-700 body-font'>
                    {data.medium || 'Oil Painting'}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <span className='text-sm text-gray-700 body-font'>
                    Artis By
                  </span>
                  <span className='text-2xl leonardo-font'>{data.artist}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
