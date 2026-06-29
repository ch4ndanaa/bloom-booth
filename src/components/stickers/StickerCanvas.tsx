"use client";

import Sticker, { StickerData } from "./Sticker";

type Props = {
  stickers: StickerData[];
  setStickers: React.Dispatch<
    React.SetStateAction<StickerData[]>
  >;
};

export default function StickerCanvas({
  stickers,
  setStickers,
}: Props) {
  function updateSticker(updated: any) {
    // DELETE HANDLING
    if (updated.deleteId) {
      setStickers((prev) =>
        prev.filter((s) => s.id !== updated.deleteId)
      );
      return;
    }

    // NORMAL UPDATE (move / resize / rotate)
    setStickers((prev) =>
      prev.map((sticker) =>
        sticker.id === updated.id
          ? {
              ...sticker,
              ...updated,
            }
          : sticker
      )
    );
  }
const clearSelection = () => {
  setStickers((prev) =>
    prev.map((s) => ({ ...s, _selected: false } as any))
  );
};
  return (
    <div
  onMouseDown={clearSelection}
  style={{
    position: "absolute",
    inset: 0,
    pointerEvents: "auto",
  }}
>
      {stickers.map((sticker) => (
        <div
          key={sticker.id}
          style={{
            pointerEvents: "auto",
          }}
        >
          <Sticker
            sticker={sticker}
            onUpdate={updateSticker}
          />
        </div>
      ))}
    </div>
  );
}