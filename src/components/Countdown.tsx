"use client";

type Props = {
  value: number | null;
};

export default function Countdown({ value }: Props) {
  if (value === null) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <h1 className="text-white text-9xl font-bold">
        {value}
      </h1>
    </div>
  );
}