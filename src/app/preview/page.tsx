"use client";

import { useEffect, useState } from "react";

export default function PreviewPage() {
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    const savedPhoto = localStorage.getItem("capturedPhoto");

    if (savedPhoto) {
      setPhoto(savedPhoto);
    }
  }, []);

  return (
    <main className="min-h-screen bg-pink-50 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-pink-600 mb-8">
        🌸 Preview
      </h1>

      {photo && (
  <div className="flex flex-col items-center">
    <img
      src={photo}
      alt="Captured"
      className="w-[400px] rounded-2xl border-4 border-pink-400"
    />

    <button
      onClick={() => window.location.href = "/camera"}
      className="mt-6 rounded-full bg-pink-500 px-6 py-3 text-white hover:bg-pink-600"
    >
      🔄 Retake
    </button>
  </div>
)}
    </main>
  );
}