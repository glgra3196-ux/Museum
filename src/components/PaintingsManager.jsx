import { Painting } from './Painting';

// Hanya meneruskan props yang relevan
export function PaintingsManager({
  paintingsData,
  onPaintingClick,
  setHoverInfo,
  playerPosition,
}) {
  return (
    <>
      {paintingsData.map((painting) => (
        <Painting
          key={painting.id}
          data={painting}
          onPaintingClick={onPaintingClick}
          setHoverInfo={setHoverInfo}
          playerPosition={playerPosition}
        />
      ))}
    </>
  );
}
