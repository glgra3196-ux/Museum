// Komponen ini menampilkan kartu kecil di sebelah kursor saat hover
export function TooltipCard({ info }) {
  // Jika tidak ada info (tidak sedang hover), jangan render apa-apa
  if (!info) {
    return null;
  }

  const { data, x, y } = info;

  return (
    <div
      className='fixed p-3 rounded-md bg-neutral-800 bg-opacity-80 backdrop-blur-sm text-white shadow-lg pointer-events-none transition-opacity duration-200'
      // Posisi diatur berdasarkan posisi kursor, dengan sedikit offset
      style={{
        left: x + 15,
        top: y + 15,
      }}
    >
      <h3 className='font-bold text-base text-white'>{data.title}</h3>
      <p className='text-sm text-neutral-300'>{data.artist}</p>
    </div>
  );
}
