"use client";

import type { PaperColor } from "./ColorSelector";
import StickerCanvas from "./stickers/StickerCanvas";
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

export default function PhotoStrip({
  photos,
  layout,
  paperColor,
  stickers,
  setStickers,
}: Props) {
  const safePhotos = Array.isArray(photos) ? photos : [];

  const visiblePhotos =
    layout === "single"
      ? safePhotos.slice(0, 1)
      : layout === "double"
      ? safePhotos.slice(0, 2)
      : safePhotos;

  const darkPaper =
    paperColor === "#1F1F1F";

  return (
    <div
      className="flex justify-center py-8"
    >
      <div
  className="photostrip"
  style={{
          width: 340,
          position: "relative",
overflow: "visible",

          background: paperColor,

          borderRadius: 28,

          padding: 22,

          boxShadow:
            "0 20px 60px rgba(0,0,0,.16)",

          transition:
            "all .35s ease",

      
        }}
      >

        <div
  style={{
    position: "absolute",
    inset: 0,
    zIndex: 50,
    pointerEvents: "none",
  }}
>
  <StickerCanvas
    stickers={stickers}
    setStickers={setStickers}
  />
</div>

        {/* Decorative Tape */}

        <div
          style={{
            position: "absolute",

            width: 70,

            height: 18,

            background:
              "rgba(255,255,255,.45)",

            backdropFilter:
              "blur(2px)",

            top: -8,

            left: 26,

            transform:
              "rotate(-8deg)",

            borderRadius: 4,
          }}
        />

        <div
          style={{
            position: "absolute",

            width: 70,

            height: 18,

            background:
              "rgba(255,255,255,.45)",

            backdropFilter:
              "blur(2px)",

            top: -8,

            right: 26,

            transform:
              "rotate(8deg)",

            borderRadius: 4,
          }}
        />

        {/* PHOTOS */}

        <div
          style={{
            display: "flex",

            flexDirection: "column",

            gap: 14,
          }}
        >
          
          {visiblePhotos.map(
            (photo, index) => (

              <div
                key={index}
                style={{
                  background: darkPaper
                    ? "#2A2A2A"
                    : "#FFFFFF",

                  padding: 8,

                  borderRadius: 16,

                  boxShadow:
                    "0 5px 15px rgba(0,0,0,.08)",
                }}
              >
                <img
                  src={photo}
                  alt=""
                  style={{
                    width: "100%",

                    display: "block",

                    borderRadius: 12,

                    objectFit: "cover",

                    aspectRatio:
                      "3 / 4",
                  }}
                />
              </div>
            )
          )}
        </div>

        {/* FOOTER */}
                <div
          style={{
            marginTop: 22,
            paddingTop: 20,
            borderTop: `1px solid ${
              darkPaper
                ? "rgba(255,255,255,.12)"
                : "rgba(0,0,0,.08)"
            }`,
            textAlign: "center",
          }}
        >
          {/* Flower */}

          <div
            style={{
              fontSize: 28,
              marginBottom: 6,
            }}
          >
            🌸
          </div>

          {/* Logo */}

          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: darkPaper
                ? "#FFFFFF"
                : "#EC4899",
              fontFamily: "sans-serif",
            }}
          >
            Bloom Booth
          </div>

          {/* Subtitle */}

          <div
            style={{
              marginTop: 6,
              fontSize: 13,
              color: darkPaper
                ? "#CFCFCF"
                : "#777777",
            }}
          >
            Captured with love ♡
          </div>

          {/* Date */}

          <div
            style={{
              marginTop: 12,
              fontSize: 11,
              letterSpacing: 2,
              color: darkPaper
                ? "#A8A8A8"
                : "#999999",
            }}
          >
            {new Date().toLocaleDateString("en-GB")}
          </div>
        </div>
      </div>
    </div>
  );
}