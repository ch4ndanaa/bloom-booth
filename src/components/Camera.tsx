"use client";

import React from "react";
import Webcam from "react-webcam";

export default function Camera() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-red-600 font-bold">
        Camera component loaded!
      </p>

      <Webcam
        audio={false}
        mirrored
        className="w-[400px] border-4 border-pink-500"
      />
    </div>
  );
}