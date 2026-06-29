"use client";

import Webcam from "react-webcam";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";

type CameraProps = {
  filter: string;
};

export type CameraHandle = {
  capture: () => string | null;
};

const Camera = forwardRef<CameraHandle, CameraProps>(
  ({ filter }, ref) => {
    const webcamRef = useRef<Webcam>(null);

    useImperativeHandle(ref, () => ({
      capture() {
        return webcamRef.current?.getScreenshot() ?? null;
      },
    }));

    return (
      <div className="flex justify-center">
        <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white">

          <Webcam
            ref={webcamRef}

            audio={false}

            mirrored={true}

            forceScreenshotSourceSize={true}

            screenshotFormat="image/jpeg"

            screenshotQuality={1}

            videoConstraints={{
              facingMode: "user",

              width: {
                ideal: 1920,
              },

              height: {
                ideal: 1080,
              },
            }}

            className={`w-[620px] h-[465px] object-cover transition-all duration-300 ${getFilterClass(
              filter
            )}`}
          />

        </div>
      </div>
    );
  }
);

Camera.displayName = "Camera";

export default Camera;

function getFilterClass(filter: string) {
  switch (filter) {
    case "Bloom":
      return "brightness-110 contrast-95 saturate-110";

    case "Digicam":
      return "contrast-110 saturate-115";

    case "Vintage":
      return "sepia";

    case "Noir":
      return "grayscale contrast-125";

    default:
      return "brightness-105";
  }
}