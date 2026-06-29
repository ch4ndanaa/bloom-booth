"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PreviewPage() {
  const [photos, setPhotos] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("photos");

    if (saved) {
      setPhotos(JSON.parse(saved));
    }
  }, []);

  return (
    <main className="min-h-screen bg-pink-50 flex justify-center items-center p-8">

      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-5xl">

        <h1 className="text-4xl font-bold text-pink-600 text-center">
          Preview
        </h1>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {photos.map((photo, index) => (
            <Image
              key={index}
              src={photo}
              alt={`Photo ${index + 1}`}
              width={250}
              height={180}
              className="rounded-xl shadow-lg"
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-5">

          <button
            onClick={() => router.push("/")}
            className="rounded-full bg-gray-300 px-6 py-3"
          >
            🔄 Retake
          </button>

          <button
            onClick={() => router.push("/layouts")}
            className="rounded-full bg-pink-500 px-6 py-3 text-white"
          >
            Continue →
          </button>

        </div>

      </div>

    </main>
  );
}