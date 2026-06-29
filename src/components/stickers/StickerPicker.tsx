"use client";

import flower1 from "@/assets/stickers/flowers/flower1.png";
import flower2 from "@/assets/stickers/flowers/flower2.png";
import flower3 from "@/assets/stickers/flowers/flower3.png";

import heart1 from "@/assets/stickers/hearts/heart1.png";
import heart2 from "@/assets/stickers/hearts/heart2.png";

import ribbon1 from "@/assets/stickers/ribbons/ribbon1.png";
import ribbon2 from "@/assets/stickers/ribbons/ribbon2.png";
import ribbon3 from "@/assets/stickers/ribbons/ribbon3.png";

import star1 from "@/assets/stickers/stars/stars1.png";
import star2 from "@/assets/stickers/stars/stars2.png";

import tape from "@/assets/stickers/tape/tape.png";

import web1 from "@/assets/stickers/webs/web1.png";
import web2 from "@/assets/stickers/webs/web2.png";

import word1 from "@/assets/stickers/words/word1.png";
import word2 from "@/assets/stickers/words/word2.png";
import word3 from "@/assets/stickers/words/word3.png";

import { StickerData } from "./Sticker";

type Props = {
  onAddSticker: (sticker: StickerData) => void;
};

const stickerGroups = [
  {
    title: "🌸 Flowers",
    size: 70,
    stickers: [flower1, flower2, flower3],
  },

  {
    title: "❤️ Hearts",
    size: 60,
    stickers: [heart1, heart2],
  },

  {
    title: "🎀 Ribbons",
    size: 80,
    stickers: [ribbon1, ribbon2, ribbon3],
  },

  {
    title: "⭐ Stars",
    size: 55,
    stickers: [star1, star2],
  },

  {
    title: "💬 Words",
    size: 140,
    stickers: [word1, word2, word3],
  },

  {
    title: "🕸 Webs",
    size: 160,
    stickers: [web1, web2],
  },

  {
    title: "📎 Tape",
    size: 180,
    stickers: [tape],
  },
];

export default function StickerPicker({
  onAddSticker,
}: Props) {
  return (
    <div className="mt-10">

      <h2 className="mb-6 text-center text-2xl font-bold text-pink-600">
        Stickers
      </h2>

      <div className="space-y-8"></div>
              {stickerGroups.map((group) => (
          <div key={group.title}>

            <h3 className="mb-3 text-lg font-semibold text-gray-700">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-3">

              {group.stickers.map((sticker, index) => (

                <button
                  key={index}
                  onClick={() =>
                    onAddSticker({
                      id: crypto.randomUUID(),
                      src: sticker.src,
                      x: 120,
                      y: 180,
                      width: group.size,
                      height: group.size,
                    })
                  }
                  className="
                    rounded-xl
                    bg-white
                    p-2
                    shadow-md
                    transition
                    hover:scale-110
                    hover:shadow-xl
                  "
                >
                  <img
                    src={sticker.src}
                    alt=""
                    draggable={false}
                    className="h-14 w-14 object-contain select-none"
                  />
                </button>

              ))}

            </div>

          </div>
        ))}

      </div>
  );
}