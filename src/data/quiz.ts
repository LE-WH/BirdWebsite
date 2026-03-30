export interface QuizQuestion {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
  dimension: "EI" | "SN" | "TF" | "JP"; // Which MBTI dimension this measures
}

// 12 questions, 3 per dimension
export const quizQuestions: QuizQuestion[] = [
  // E vs I (Extraversion vs Introversion)
  {
    id: 1,
    question: "At a bird-watching gathering, you would rather...",
    optionA: "Chat with other bird watchers and share sightings",
    optionB: "Find a quiet spot and observe on your own",
    dimension: "EI",
  },
  {
    id: 2,
    question: "After a long day, you recharge by...",
    optionA: "Hanging out with friends or going somewhere lively",
    optionB: "Spending time alone with your thoughts or a hobby",
    dimension: "EI",
  },
  {
    id: 3,
    question: "When making new friends, you typically...",
    optionA: "Introduce yourself first and start conversations easily",
    optionB: "Wait for others to approach and warm up slowly",
    dimension: "EI",
  },

  // S vs N (Sensing vs Intuition)
  {
    id: 4,
    question: "When you spot a new bird, you first notice...",
    optionA: "Its colors, size, and specific markings",
    optionB: "The feeling it gives you and what it might symbolize",
    dimension: "SN",
  },
  {
    id: 5,
    question: "When planning a trip, you prefer to...",
    optionA: "Have a detailed itinerary with specific activities",
    optionB: "Have a rough idea and figure things out as you go",
    dimension: "SN",
  },
  {
    id: 6,
    question: "You tend to focus more on...",
    optionA: "What is real and happening right now",
    optionB: "What could be possible in the future",
    dimension: "SN",
  },

  // T vs F (Thinking vs Feeling)
  {
    id: 7,
    question: "When a friend asks for advice, you usually...",
    optionA: "Analyze the situation and give logical suggestions",
    optionB: "Listen to their feelings and offer emotional support",
    dimension: "TF",
  },
  {
    id: 8,
    question: "When making an important decision, you rely more on...",
    optionA: "Facts, data, and objective analysis",
    optionB: "Your values and how it affects people involved",
    dimension: "TF",
  },
  {
    id: 9,
    question: "In a disagreement, it's more important to...",
    optionA: "Find the truth, even if feelings get hurt",
    optionB: "Maintain harmony and consider everyone's feelings",
    dimension: "TF",
  },

  // J vs P (Judging vs Perceiving)
  {
    id: 10,
    question: "Your workspace or room is usually...",
    optionA: "Neat and organized with everything in its place",
    optionB: "A bit messy but you know where everything is",
    dimension: "JP",
  },
  {
    id: 11,
    question: "Deadlines make you feel...",
    optionA: "Motivated — you like to finish things early",
    optionB: "Pressured — you work best with last-minute energy",
    dimension: "JP",
  },
  {
    id: 12,
    question: "On weekends, you prefer to...",
    optionA: "Have plans set in advance",
    optionB: "Keep it open and decide in the moment",
    dimension: "JP",
  },
];

// Calculate MBTI type from answers
// answers: map of questionId -> "A" | "B"
export function calculateResult(answers: Record<number, "A" | "B">): string {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const q of quizQuestions) {
    const answer = answers[q.id];
    if (!answer) continue;

    switch (q.dimension) {
      case "EI":
        answer === "A" ? scores.E++ : scores.I++;
        break;
      case "SN":
        answer === "A" ? scores.S++ : scores.N++;
        break;
      case "TF":
        answer === "A" ? scores.T++ : scores.F++;
        break;
      case "JP":
        answer === "A" ? scores.J++ : scores.P++;
        break;
    }
  }

  return (
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P")
  );
}
