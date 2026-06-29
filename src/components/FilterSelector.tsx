"use client";

import type { CameraStyle } from "@/utils/imageProcessor";

type Props = {
  selected: CameraStyle;
  onSelect: (filter: CameraStyle) => void;
};

const filters: CameraStyle[] = [
  "Original",
  "Bloom",
  "Digicam",
  "Vintage",
  "Noir",
];

export default function FilterSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mt-8">

      <h2 className="mb-3 text-lg font-semibold text-gray-700">
        🎨 Filters
      </h2>

      <div className="flex flex-wrap gap-3">

        {filters.map((filter) => (

          <button
            key={filter}
            onClick={() => onSelect(filter)}
            className={`
              rounded-full
              border
              px-5
              py-2
              font-medium
              transition-all
              duration-200

              ${
                selected === filter
                  ? "border-pink-500 bg-pink-500 text-white shadow-md"
                  : "border-gray-300 bg-white text-gray-700 hover:border-pink-300 hover:bg-pink-50"
              }
            `}
          >
            {filter}
          </button>

        ))}

      </div>

    </div>
  );
}