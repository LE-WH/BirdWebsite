import Link from "next/link";

export default function Home() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-[linear-gradient(135deg,#4a7c59,#6ba368,#d4a843)]"
      style={{ backgroundImage: "url('/bg-home.jpg'), linear-gradient(135deg, #4a7c59, #6ba368, #d4a843)" }}
    >
      {/* Dark overlay so buttons are readable on any background */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 w-full max-w-md">
        <Link
          href="/quiz"
          className="w-full py-4 text-center text-xl font-bold tracking-wide
                     bg-white/90 text-foreground rounded-lg hover:bg-white transition-colors"
        >
          Quiz
        </Link>

        <div className="flex gap-4 w-full">
          <Link
            href="/gallery"
            className="flex-1 py-3 text-center text-base font-semibold tracking-wide
                       bg-white/90 text-foreground rounded-lg hover:bg-white transition-colors"
          >
            Gallery
          </Link>
          <Link
            href="/community"
            className="flex-1 py-3 text-center text-base font-semibold tracking-wide
                       bg-white/90 text-foreground rounded-lg hover:bg-white transition-colors"
          >
            Community
          </Link>
        </div>
      </div>
    </div>
  );
}
