"use client";

import { useState } from "react";
import { Rnd } from "react-rnd";

export type StickerData = {
  id: string;
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
};

type Props = {
  sticker: StickerData;
  onUpdate: (sticker: StickerData | { deleteId: string }) => void;
};

export default function Sticker({ sticker, onUpdate }: Props) {
  const [selected, setSelected] = useState(false);

  const rotation = sticker.rotation || 0;

  return (
    <Rnd
      bounds={undefined}
      size={{
        width: sticker.width,
        height: sticker.height,
      }}
      position={{
        x: sticker.x,
        y: sticker.y,
      }}
      onMouseDown={() => setSelected(true)}
      onDragStart={() => setSelected(true)}
      onDragStop={(_, data) => {
        onUpdate({
          ...sticker,
          x: data.x,
          y: data.y,
        });
      }}
      onResizeStop={(_, __, ref, ___, position) => {
        onUpdate({
          ...sticker,
          x: position.x,
          y: position.y,
          width: ref.offsetWidth,
          height: ref.offsetHeight,
        });
      }}
      lockAspectRatio
      enableResizing={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topRight: true,
        bottomRight: true,
        bottomLeft: true,
        topLeft: true,
      }}
      style={{
        zIndex: selected ? 1000 : 999,
        cursor: "grab",
      }}
    >
      {/* ROTATION WRAPPER */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `rotate(${rotation}deg)`,
          transition: "transform 0.2s ease",
        }}
      >
        <img
          src={sticker.src}
          alt=""
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            pointerEvents: "none",
            userSelect: "none",
          }}
        />
      </div>

      {/* TOOLBAR */}
      {selected && (
        <div
          style={{
            position: "absolute",
            top: -35,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
            background: "white",
            padding: "4px 8px",
            borderRadius: 999,
            boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
            zIndex: 2000,
          }}
        >
          {/* ROTATE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUpdate({
                ...sticker,
                rotation: rotation + 15,
              });
            }}
            style={{
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            ↻
          </button>

          {/* DELETE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUpdate({
                deleteId: sticker.id,
              } as any);
            }}
            style={{
              fontSize: 14,
              color: "red",
              cursor: "pointer",
            }}
          >
            🗑
          </button>

          {/* CLOSE SELECTION */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelected(false);
            }}
            style={{
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      )}
    </Rnd>
  );
}