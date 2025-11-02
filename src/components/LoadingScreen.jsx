import { useState, useEffect } from 'react';

export function LoadingScreen({ started, ready, onStart, progress }) {
  const [show, setShow] = useState(true);

  // Efek untuk menghilangkan komponen dari DOM setelah animasi fade-out selesai
  useEffect(() => {
    if (started) {
      const timer = setTimeout(() => setShow(false), 500);
      return () => clearTimeout(timer);
    }
  }, [started]);

  if (!show) {
    return null;
  }

  const clampedProgress = Math.min(progress, 100);

  return (
    <div
      className={`fixed inset-0 bg-neutral-900 text-white grid place-items-center transition-opacity duration-500 ease-in-out z-50
        ${started ? 'opacity-0' : 'opacity-100'}
        ${started ? 'pointer-events-none' : 'pointer-events-auto'}
      `}
    >
      <div className='flex flex-col items-center justify-center text-center'>
        {/* Judul di Kiri Atas */}
        <div className='absolute top-8 left-8 text-neutral-400 text-sm tracking-widest'>
          <p>MUSEUM</p>
          <p>EXHIBITION</p>
        </div>

        {/* PERBAIKAN: Teks dipindahkan ke atas dan diberi ruang di bawah */}
        <div className='relative h-10 mb-8 w-full text-center'>
          <p
            className={`absolute inset-0 w-full transition-opacity duration-1000 ease-in-out text-neutral-400 tracking-widest text-sm ${
              !ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            LOADING EXHIBITION BUILDING
          </p>
          <div
            className={`absolute inset-0 w-full flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out text-neutral-400 tracking-widest text-sm ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Teks dipecah menjadi dua baris */}
            <p>YOUR EXHIBITION IS READY</p>
            <p>TO EXPLORE</p>
          </div>
        </div>

        {/* Konten di tengah sekarang kondisional */}
        {ready ? (
          // Jika sudah ready, tampilkan tombol START melingkar
          <button
            onClick={onStart}
            className='w-40 h-40 rounded-full border border-white flex items-center justify-center text-white tracking-widest text-xl transition-all duration-300 hover:bg-white hover:text-black focus:ring-2 focus:ring-white-500 focus:ring-offset-3 focus:ring-offset-slate-900'
          >
            START
          </button>
        ) : (
          // Jika masih loading, tampilkan spinner Tailwind
          <div className='relative w-40 h-40 flex items-center justify-center'>
            <div className='w-full h-full rounded-full border border-neutral-700 absolute'></div>
            <div className='w-full h-full rounded-full border-t border-white animate-spin absolute'></div>

            <span className='text-xl font-light text-neutral-300'>
              {Math.round(clampedProgress)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
