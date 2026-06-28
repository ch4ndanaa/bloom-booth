"use client";

import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import { useRouter } from "next/navigation";

export default function Camera() {
  const webcamRef = useRef<Webcam>(null);
  const router = useRouter();
  const [photo, setPhoto] = useState<string | null>(null);

  const capture = () => {
  const imageSrc = webcamRef.current?.getScreenshot();

  if (imageSrc) {
    setPhoto(imageSrc);

    localStorage.setItem("capturedPhoto", imageSrc);

    router.push("/preview");
  }
};

  return (
    <div className="flex flex-col items-center gap-4">

      <Webcam
        ref={webcamRef}
        audio={false}
        mirrored
        className="w-[400px] border-4 border-pink-500"
      />
      <button
  onClick={capture}
  className="mt-4 rounded-full bg-pink-500 px-6 py-3 text-white hover:bg-pink-600"
>
  📸 Capture
</button>
    </div>
  );
}