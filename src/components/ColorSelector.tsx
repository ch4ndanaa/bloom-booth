"use client";

export const paperColors = [
  {
    id: "white",
    color: "#FFFFFF",
    label: "White",
  },
  {
    id: "pink",
    color: "#efabc9",
    label: "Pink",
  },
  {
    id: "lavender",
    color: "#8ed4ec",
    label: "Lavender",
  },
  {
    id: "sky",
    color: "#105281",
    label: "Sky",
  },
  {
    id: "cream",
    color: "#c44f4f",
    label: "Cream",
  },
  {
    id: "mint",
    color: "#eaf68f",
    label: "Mint",
  },
  {
    id: "black",
    color: "#1F1F1F",
    label: "Black",
  },
  {
    id: "brown",
    color: "#ba8a5b",
    label: "Brown",
  },
];

export type PaperColor = (typeof paperColors)[number]["color"];

type Props = {
  selected: PaperColor;
  onSelect: (color: PaperColor) => void;
};

export default function ColorSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mt-10">

      <h3 className="mb-5 text-center text-lg font-semibold text-gray-700">
        Paper Color
      </h3>

      <div className="flex flex-wrap justify-center gap-4">

        {paperColors.map((paper) => (

          <button
            key={paper.id}
            onClick={() => onSelect(paper.color)}
            title={paper.label}
            className={`
              h-11
              w-11
              rounded-full
              border-2
              transition-all
              duration-200
              ${
                selected === paper.color
                  ? "scale-110 border-pink-500 ring-4 ring-pink-200"
                  : "border-gray-300 hover:scale-105"
              }
            `}
            style={{
              backgroundColor: paper.color,
            }}
          />

        ))}

      </div>

      <p className="mt-4 text-center text-sm text-gray-500">
        Choose your photostrip paper color
      </p>

    </div>
  );
}