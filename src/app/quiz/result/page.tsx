"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getBirdByType } from "@/data/birds";
import { Suspense } from "react";

function ResultContent() {
  const searchParams = useSearchParams();
  const mbpiType = searchParams.get("type") || "INTJ";
  const bird = getBirdByType(mbpiType);

  if (!bird) {
    return (
      <div className="text-center py-20">
        <p>Something went wrong. <Link href="/quiz" className="text-primary underline">Retake the quiz</Link></p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12 text-center">
      <p className="text-sm text-foreground/50 mb-2">Your bird personality is...</p>

      <h1 className="text-4xl font-bold mb-2">{bird.name}</h1>
      <p className="text-sm text-primary font-medium mb-6">{bird.mbpiType}</p>

      {/* Placeholder for bird image */}
      <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center text-6xl">
        🐦
      </div>

      <p className="text-lg text-foreground/80 mb-6">{bird.description}</p>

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

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/quiz"
          className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary-light transition-colors"
        >
          Retake Quiz
        </Link>
        <Link
          href={`/gallery/${bird.id}`}
          className="px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary/5 transition-colors"
        >
          Learn More
        </Link>
        <Link
          href="/community"
          className="px-6 py-3 border border-foreground/20 rounded-full hover:bg-foreground/5 transition-colors"
        >
          Share Your Art
        </Link>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
      <ResultContent />
    </Suspense>
  );
}
