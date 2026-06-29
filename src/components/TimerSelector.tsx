"use client";

type Props = {
  selected: number;
  onSelect: (value: number) => void;
};

export default function TimerSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mt-8">

      <h2 className="mb-3 text-lg font-semibold text-gray-700">
        ⏱ Countdown
      </h2>

      <div className="flex gap-3">

        {[3, 5, 10].map((time) => (
          <button
            key={time}
            onClick={() => onSelect(time)}
            className={`
              rounded-full
              px-5 py-2
              font-medium
              transition-all
              duration-200
              border

              ${
                selected === time
                  ? "bg-pink-500 border-pink-500 text-white shadow-md"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-pink-50 hover:border-pink-300"
              }
            `}
          >
            {time}s
          </button>
        ))}

      </div>

    </div>
  );
}