"use client";

type Props = {
  enabled: boolean;
  onToggle: () => void;
};

export default function BeautyToggle({
  enabled,
  onToggle,
}: Props) {
  return (
    <div className="mt-8">
      <h2 className="mb-3 text-lg font-semibold">
        ✨ Beauty Mode
      </h2>

      <button
        onClick={onToggle}
        className={`rounded-full px-6 py-2 transition ${
          enabled
            ? "bg-pink-500 text-white"
            : "border bg-white"
        }`}
      >
        {enabled ? "ON" : "OFF"}
      </button>
    </div>
  );
}