"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Countdown from "@/components/Countdown";
import type { CameraHandle } from "@/components/Camera";
import Camera from "@/components/Camera";
import FilterSelector from "@/components/FilterSelector";
import TimerSelector from "@/components/TimerSelector";
import PhotoCountSelector from "@/components/PhotoCountSelector";
import BeautyToggle from "@/components/BeautyToggle";
import { processImage } from "@/utils/imageProcessor";
import type { CameraStyle } from "@/utils/imageProcessor";

export default function Home() {

const [filter, setFilter] = useState<CameraStyle>("Original");
  const [timer, setTimer] = useState(3);
  const [photos, setPhotos] = useState(3);
  const [beauty, setBeauty] = useState(true);
  const router = useRouter();

  const cameraRef = useRef<CameraHandle>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const startSession = async () => {
  if (isCapturing) return;

  setIsCapturing(true);

  const captured: string[] = [];

  try {
    for (let i = 0; i < photos; i++) {
      for (let c = timer; c >= 1; c--) {
        setCountdown(c);
        await new Promise((r) => setTimeout(r, 1000));
      }

      setCountdown(null);

      const photo = cameraRef.current?.capture();

if (photo) {
  const processed = await processImage(photo, {
  filter,
  beauty,
});
  captured.push(processed);
}

      await new Promise((r) => setTimeout(r, 600));
    }

    localStorage.setItem("photos", JSON.stringify(captured));
    router.push("/editor");
  } finally {
    setIsCapturing(false);
  }
};
  return (
    <main className="min-h-screen bg-pink-50 py-10">

      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-2xl">

        <h1 className="text-center text-5xl font-bold text-pink-600">
          🌸 Bloom Booth
        </h1>

        <p className="mt-3 text-center text-gray-500">
          Capture aesthetic photobooth memories.
        </p>

        <div className="mt-10">
         <Camera
    ref={cameraRef}
    filter={filter}
/>
        </div>

        <Countdown value={countdown} />

        <FilterSelector
          selected={filter}
          onSelect={setFilter}
        />

        <TimerSelector
          selected={timer}
          onSelect={setTimer}
        />

        <PhotoCountSelector
          selected={photos}
          onSelect={setPhotos}
        />

        <BeautyToggle
          enabled={beauty}
          onToggle={() => setBeauty(!beauty)}
        />

        <button
  onClick={startSession}
  disabled={isCapturing}
  className="mt-10 w-full rounded-full bg-pink-500 py-4 text-lg font-semibold text-white transition hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed"
>
  {isCapturing ? "Capturing..." : "✨ Start Session"}
</button>

      </div>

    </main>
  );
}