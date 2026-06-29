"use client";

import PhotoStrip from "./PhotoStrip";
import type { PaperColor } from "./ColorSelector";
import type { StickerData } from "./stickers/Sticker";

type Props = {
  photos: string[];
  layout: "single" | "double" | "strip";
  paperColor: PaperColor;

  stickers: StickerData[];
  setStickers: React.Dispatch<
    React.SetStateAction<StickerData[]>
  >;
};

export default function LayoutCanvas({
  photos,
  layout,
  paperColor,
  stickers,
  setStickers,
}: Props) {
  return (
    <PhotoStrip
      photos={photos}
      layout={layout}
      paperColor={paperColor}
      stickers={stickers}
      setStickers={setStickers}
    />
  );
}