"use client";

import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";

import LayoutCanvas from "@/components/LayoutCanvas";

import ColorSelector, {
  PaperColor,
} from "@/components/ColorSelector";

import StickerPicker from "@/components/stickers/StickerPicker";

import type { StickerData } from "@/components/stickers/Sticker";

type Layout = "single" | "double" | "strip";

export default function EditorPage() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [layout, setLayout] =
    useState<Layout>("strip");

  const [paperColor, setPaperColor] =
    useState<PaperColor>("#FFFFFF");

  const [stickers, setStickers] =
    useState<StickerData[]>([]);

  const stripRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved =
      localStorage.getItem("photos");

    if (saved) {
      setPhotos(JSON.parse(saved));
    }
  }, []);

  async function handleDownload() {
    if (!stripRef.current) return;

    const dataUrl = await toPng(stripRef.current, {
      cacheBust: true,
      pixelRatio: 3,
    });

    const link =
      document.createElement("a");

    link.download = "Bloom-Booth.png";
    link.href = dataUrl;
    link.click();
  }

  function handleRetake() {
    localStorage.removeItem("photos");
    window.location.href = "/";
  }

  return (
    <main className="min-h-screen bg-pink-50 p-10">

      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-10 shadow-2xl">

        <h1 className="text-center text-5xl font-bold text-pink-600">
          Customize
        </h1>

        {/* PREVIEW */}

        <div
          ref={stripRef}
          className="mt-10 flex justify-center"
        >
          <LayoutCanvas
            photos={photos}
            layout={layout}
            paperColor={paperColor}
            stickers={stickers}
            setStickers={setStickers}
          />
        </div>

        {/* LAYOUT */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <button
            onClick={() =>
              setLayout("single")
            }
            className={`rounded-full px-6 py-3 transition ${
              layout === "single"
  ? "bg-pink-500 text-white shadow-md"
  : "bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200"
            }`}
          >
            Single
          </button>

         <button
  onClick={() => setLayout("double")}
  className={`
    rounded-full
    border
    px-6
    py-3
    font-medium
    transition-all
    duration-200
    ${
      layout === "double"
        ? "bg-pink-500 border-pink-500 text-white shadow-md"
        : "bg-white border-gray-300 text-gray-700 hover:bg-pink-50 hover:border-pink-300"
    }
  `}
>
  Double
</button>

          <button
  onClick={() => setLayout("strip")}
  className={`
    rounded-full
    border
    px-6
    py-3
    font-medium
    transition-all
    duration-200
    ${
      layout === "strip"
        ? "bg-pink-500 border-pink-500 text-white shadow-md"
        : "bg-white border-gray-300 text-gray-700 hover:bg-pink-50 hover:border-pink-300"
    }
  `}
>
  Strip
</button>

        </div>

        {/* PAPER COLORS */}

        <ColorSelector
          selected={paperColor}
          onSelect={setPaperColor}
        />

        {/* STICKERS */}

        <StickerPicker
          onAddSticker={(sticker) =>
            setStickers((prev) => [
              ...prev,
              sticker,
            ])
          }
        />

        {/* ACTION BUTTONS */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <button
            onClick={handleDownload}
            className="rounded-full bg-pink-500 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-pink-600"
          >
            📥 Download
          </button>

          <button
            onClick={handleRetake}
            className="rounded-full border-2 border-pink-500 bg-white px-8 py-3 font-semibold text-pink-500 transition-all duration-200 hover:bg-pink-50"
          >
            📷 Retake Photos
          </button>

        </div>

        <div className="mt-12 text-center text-sm text-gray-400">
  Made with 🌸 Bloom Booth
</div>

      </div>

    </main>
  );
}