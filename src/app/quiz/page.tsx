"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { quizQuestions, calculateResult } from "@/data/quiz";

export default function QuizPage() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, "A" | "B">>({});

  const question = quizQuestions[current];
  const total = quizQuestions.length;
  const progress = Math.round((Object.keys(answers).length / total) * 100);

  function handleAnswer(choice: "A" | "B") {
    const updated = { ...answers, [question.id]: choice };
    setAnswers(updated);

    if (current < total - 1) {
      setCurrent(current + 1);
    } else {
      const mbpiType = calculateResult(updated);
      router.push(`/quiz/result?type=${mbpiType}`);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-foreground/60 mb-1">
          <span>Question {current + 1} of {total}</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-foreground/10 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

      <div className="space-y-3">
        <button
          onClick={() => handleAnswer("A")}
          className="w-full text-left p-4 rounded-xl bg-card-bg border border-foreground/10
                     hover:border-primary hover:shadow-sm transition-all"
        >
          {question.optionA}
        </button>
        <button
          onClick={() => handleAnswer("B")}
          className="w-full text-left p-4 rounded-xl bg-card-bg border border-foreground/10
                     hover:border-primary hover:shadow-sm transition-all"
        >
          {question.optionB}
        </button>
      </div>

      {/* Back button */}
      {current > 0 && (
        <button
          onClick={() => setCurrent(current - 1)}
          className="mt-6 text-sm text-foreground/50 hover:text-foreground transition-colors"
        >
          ← Previous question
        </button>
      )}
    </div>
  );
}
