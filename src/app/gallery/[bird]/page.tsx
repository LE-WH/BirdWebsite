import { notFound } from "next/navigation";
import Link from "next/link";
import { birds, getBirdById } from "@/data/birds";

// Generate static pages for all birds
export function generateStaticParams() {
  return birds.map((b) => ({ bird: b.id }));
}

export default async function BirdDetailPage({
  params,
}: {
  params: Promise<{ bird: string }>;
}) {
  const { bird: birdId } = await params;
  const bird = getBirdById(birdId);

  if (!bird) notFound();

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <Link
        href="/gallery"
        className="text-sm text-foreground/50 hover:text-foreground transition-colors"
      >
        ← Back to Gallery
      </Link>

      <div className="text-center mt-6">
        <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-5xl">
          🐦
        </div>

        <h1 className="text-3xl font-bold">{bird.name}</h1>
        <p className="text-primary font-medium mb-4">{bird.mbpiType}</p>
        <p className="text-foreground/80 mb-6">{bird.description}</p>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {bird.traits.map((trait) => (
            <span
              key={trait}
              className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
            >
              {trait}
            </span>
          ))}
        </div>

        <Link
          href="/quiz"
          className="inline-block px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-light transition-colors"
        >
          Take the Quiz
        </Link>
      </div>
    </div>
  );
}
