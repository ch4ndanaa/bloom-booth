import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50 flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-pink-600">
        🌸 Bloom Booth
      </h1>

      <p className="mt-4 text-xl text-gray-600">
        Capture memories beautifully.
      </p>

      <Link
        href="/camera"
        className="mt-10 rounded-full bg-pink-500 px-8 py-4 text-xl text-white hover:bg-pink-600 transition"
      >
        Start
      </Link>
    </main>
  );
}