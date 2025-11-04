import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

// Komponen untuk modal UI 2D slideshow
function CarouselCard({ project, isActive }) {
  console.log('CarouselCard received project:', project);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [nextSlideIndex, setNextSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const slides = project.slides || [];

  console.log('CarouselCard slides:', slides);

  // Efek untuk AUTOPLAY slideshow HANYA jika card sedang aktif DAN bukan dalam modal mode
  useEffect(() => {
    let interval;
    if (isActive && slides.length > 1 && !project.isModalMode) {
      // Tambahkan kondisi !project.isModalMode
      interval = setInterval(() => {
        const newIndex = (currentSlideIndex + 1) % slides.length;

        // Logic fade transisi dari 'SlideCard' Anda
        setNextSlideIndex(newIndex);
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentSlideIndex(newIndex);
          setIsTransitioning(false);
        }, 500); // Durasi fade
      }, 2000); // Ganti slide setiap 2 detik
    } else {
      // Jika card tidak aktif atau dalam modal mode, reset ke slide pertama
      setCurrentSlideIndex(0);
      setNextSlideIndex(0);
    }

    // Cleanup interval saat card tidak aktif atau unmount
    return () => clearInterval(interval);
  }, [isActive, currentSlideIndex, slides.length, project.isModalMode]); // Tambahkan project.isModalMode ke dependency

  const currentSlide = slides[currentSlideIndex];
  const nextSlide = slides[nextSlideIndex];

  console.log('Current slide:', currentSlide, 'at index:', currentSlideIndex);

  return (
    <div
      className={`relative w-full h-full rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ${
        isActive ? 'opacity-100' : 'opacity-80 blur-sm'
      }`}
    >
      {/* Container untuk gambar (agar fade transisinya rapi) */}
      <div className='absolute inset-0 w-full h-full'>
        {/* Gambar Saat Ini */}
        <img
          src={currentSlide?.slideurl}
          alt={`Slide ${currentSlideIndex + 1}`}
          className={`absolute inset-0 w-full h-full object-cover select-none transition-opacity duration-500 ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
          draggable={false}
          onLoad={() =>
            console.log('Image loaded successfully:', currentSlide?.slideurl)
          }
          onError={(e) => {
            console.log('Image load error for:', currentSlide?.slideurl);
            console.log('Full currentSlide object:', currentSlide);
            e.target.onerror = null;
            e.target.src =
              'https://placehold.co/960x540/CCCCCC/AAAAAA?text=Error';
          }}
        />
        {/* Gambar Berikutnya (untuk fade) */}
        {isTransitioning && (
          <img
            src={nextSlide?.slideurl}
            alt={`Slide ${nextSlideIndex + 1}`}
            className='absolute inset-0 w-full h-full object-cover select-none opacity-100' // Muncul saat transisi
            draggable={false}
            onError={(e) => {
              console.log('Next image load error for:', nextSlide?.slideurl);
              e.target.onerror = null;
              e.target.src =
                'https://placehold.co/960x540/CCCCCC/AAAAAA?text=Error';
            }}
          />
        )}
      </div>
    </div>
  );
}

// --- Komponen Modal (3D Carousel Container) ---
function CarouselModal({
  data,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
  isModalMode = false,
}) {
  console.log('CarouselModal props:', {
    data,
    currentIndex,
    onClose,
    onNext,
    onPrevious,
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const dragThreshold = 50;
  const transitionDuration = 300;

  useEffect(() => {
    if (currentIndex !== null) {
      setTimeout(() => setIsVisible(true), 10);
    }
  }, [currentIndex]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, transitionDuration);
  };

  const getClientX = (e) => (e.touches ? e.touches[0].clientX : e.clientX);

  const handleDragStart = (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
      return;
    }
    setIsDragging(true);
    setStartX(getClientX(e));
    setDragDelta(0);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const currentX = getClientX(e);
    setDragDelta(currentX - startX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    console.log('Drag ended with delta:', dragDelta);

    // --- LOGIKA DIBALIK (sesuai permintaan terakhir) ---
    if (dragDelta > dragThreshold) {
      // Drag Kanan (positif) -> Pindah ke Sebelumnya
      console.log('Calling onPrevious');
      onPrevious();
    } else if (dragDelta < -dragThreshold) {
      // Drag Kiri (negatif) -> Pindah ke Berikutnya
      console.log('Calling onNext');
      onNext();
    }

    setDragDelta(0);
  };

  if (currentIndex === null || !data || !data.projects) {
    console.log('CarouselModal not rendering:', {
      currentIndex,
      data: !!data,
      projects: data?.projects,
    });
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } select-none`}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-md transition-all duration-${transitionDuration} ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
        aria-hidden='true'
      />

      {/* Tombol Close */}
      <button
        onClick={handleClose}
        className={`absolute top-6 right-6 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-white bg-opacity-70 border border-gray-300 hover:bg-white transition-all duration-${transitionDuration} ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <X className='h-5 w-5 text-gray-600' />
      </button>

      {/* Panggung Carousel 3D */}
      <div
        className={`relative w-full h-full flex items-center justify-center transition-opacity duration-${transitionDuration} ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ perspective: '1000px' }}
      >
        <div
          className='relative'
          style={{
            width: '960px',
            height: '540px',
            transformStyle: 'preserve-3d',
          }}
        >
          {data.projects.map((project, index) => {
            // *** BERUBAH: Iterasi 'data.projects' ***
            const offset = index - currentIndex;
            const total = data.projects.length; // *** BERUBAH: 'data.projects.length' ***

            let displayOffset = offset;
            // Logika untuk putaran tak terbatas (looping)
            if (Math.abs(offset) > total / 2) {
              displayOffset = offset > 0 ? offset - total : offset + total;
            }

            const isCurrent = displayOffset === 0;
            const transform = `
              rotateY(${displayOffset * -20}deg)
              translateX(${displayOffset * 480}px)
              translateZ(${isCurrent ? '0px' : '-200px'})
              scale(${isCurrent ? 1 : 0.8})
            `;

            const style = {
              transform: transform,
              transition: 'transform 0.4s ease-out',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: isCurrent ? 10 : 1,
              // Hanya tampilkan 3 card terdekat (tengah, kiri, kanan)
              opacity: Math.abs(displayOffset) <= 1 ? 1 : 0,
              pointerEvents: isCurrent ? 'auto' : 'none',
            };

            return (
              <div style={style} key={project.id}>
                {' '}
                {/* *** BERUBAH: 'project.id' *** */}
                <CarouselCard
                  project={{ ...project, isModalMode }}
                  isActive={isCurrent}
                />{' '}
                {/* *** BERUBAH: 'project={project}' *** */}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CarouselModal;
