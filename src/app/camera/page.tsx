import Camera from "@/components/Camera";

export default function CameraPage() {
  return (
    <main className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-pink-600 mb-4">
        🌸 Bloom Booth
      </h1>

      <p className="text-gray-600 mb-8">
        Capture memories beautifully.
      </p>

      <Camera />
    </main>
  );
}