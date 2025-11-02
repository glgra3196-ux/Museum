import React from 'react';

// Komponen ini menampilkan kartu detail video saat diklik
export function VideoCard({ data, onClose }) {
  if (!data) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        maxWidth: '500px',
        width: '90%',
        zIndex: 1000,
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '20px',
          cursor: 'pointer',
        }}
      >
        ×
      </button>

      <h2 style={{ marginTop: 0, marginBottom: '10px' }}>{data.title}</h2>
      <p style={{ marginBottom: '15px', color: '#ccc' }}>{data.description}</p>

      <video
        src={data.videoUrl}
        controls
        style={{
          width: '100%',
          borderRadius: '5px',
        }}
        autoPlay
        muted
      />
    </div>
  );
}
