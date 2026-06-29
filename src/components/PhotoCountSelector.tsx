"use client";

type Props = {
  selected: number;
  onSelect: (value: number) => void;
};

export default function PhotoCountSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mt-8">

      <h2 className="mb-3 text-lg font-semibold text-gray-700">
        📷 Number of Photos
      </h2>

      <div className="flex gap-3">

        {[1, 2, 3].map((count) => (
          <button
            key={count}
            onClick={() => onSelect(count)}
            className={`
              rounded-full
              border
              px-5
              py-2
              font-medium
              transition-all
              duration-200

              ${
                selected === count
                  ? "bg-pink-500 border-pink-500 text-white shadow-md"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-pink-50 hover:border-pink-300"
              }
            `}
          >
            {count}
          </button>
        ))}

      </div>

    </div>
  );
}
