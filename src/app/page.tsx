export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-pink-600">
          🌸 Bloom Booth
        </h1>

        <p className="mt-4 text-gray-600">
          Capture memories beautifully.
        </p>

        <button className="mt-8 rounded-full bg-pink-500 px-6 py-3 text-white hover:bg-pink-600 transition">
          Start
        </button>
      </div>
    </main>
  );
}