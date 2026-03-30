import Link from "next/link";
import { birds } from "@/data/birds";

export default function GalleryPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-2">Bird Gallery</h1>
      <p className="text-center text-foreground/60 mb-8">
        All 16 bird personality types. Tap one to learn more!
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {birds.map((bird) => (
          <Link
            key={bird.id}
            href={`/gallery/${bird.id}`}
            className="bg-card-bg rounded-xl p-4 text-center border border-foreground/10
                       hover:shadow-md transition-shadow"
          >
            <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
              🐦
            </div>
            <h3 className="font-semibold">{bird.name}</h3>
            <p className="text-xs text-primary">{bird.mbpiType}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
