import { Dialog } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/solid';

// Komponen untuk modal UI 2D
export function PaintingCard({ data, onClose }) {
  if (!data) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <Dialog open={!!data} onClose={onClose} className='relative z-50'>
        {/* Backdrop */}
        <div className='fixed inset-0 bg-black/50' aria-hidden='true' />

        {/* Konten Modal */}
        <div className='fixed inset-0 flex items-center justify-center p-4'>
          <Dialog.Panel className='w-full max-w-xl rounded-lg bg-white shadow-xl overflow-hidden'>
            {/* Tampilkan gambar dari imageUrl */}
            <img
              src={data.imageUrl}
              alt={data.title}
              className='w-full h-80 object-cover'
            />

            <div className='p-6 relative'>
              <button
                onClick={onClose}
                className='absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors'
              >
                <XMarkIcon className='h-6 w-6' />
              </button>
              <Dialog.Title className='text-2xl font-bold text-gray-900'>
                {data.title}
              </Dialog.Title>
              <p className='mt-1 text-md font-semibold text-gray-600'>
                {data.artist} ({data.year})
              </p>
              <Dialog.Description className='mt-4 text-gray-700 text-base'>
                {data.description}
              </Dialog.Description>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
