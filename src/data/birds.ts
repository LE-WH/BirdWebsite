export interface Bird {
  id: string;
  name: string;
  mbpiType: string; // Our custom "MBPI" (Myers-Birds Personality Index)
  description: string;
  traits: string[];
  image: string; // placeholder path in /public/birds/
}

// 16 bird types mapped to MBTI-like categories
// You can customize names, descriptions, and traits later
export const birds: Bird[] = [
  {
    id: "owl",
    name: "Owl",
    mbpiType: "INTJ",
    description: "The strategic thinker. Quiet, observant, and always three steps ahead.",
    traits: ["Strategic", "Independent", "Analytical", "Visionary"],
    image: "/birds/owl.png",
  },
  {
    id: "eagle",
    name: "Eagle",
    mbpiType: "ENTJ",
    description: "The bold leader. Commanding presence with a clear sense of direction.",
    traits: ["Decisive", "Ambitious", "Confident", "Direct"],
    image: "/birds/eagle.png",
  },
  {
    id: "crane",
    name: "Crane",
    mbpiType: "INFJ",
    description: "The wise idealist. Graceful, intuitive, and deeply empathetic.",
    traits: ["Insightful", "Empathetic", "Principled", "Creative"],
    image: "/birds/crane.png",
  },
  {
    id: "swan",
    name: "Swan",
    mbpiType: "ENFJ",
    description: "The inspiring mentor. Elegant and warm, bringing out the best in others.",
    traits: ["Charismatic", "Altruistic", "Warm", "Persuasive"],
    image: "/birds/swan.png",
  },
  {
    id: "raven",
    name: "Raven",
    mbpiType: "INTP",
    description: "The curious inventor. Endlessly fascinated by how things work.",
    traits: ["Logical", "Inventive", "Curious", "Abstract"],
    image: "/birds/raven.png",
  },
  {
    id: "parrot",
    name: "Parrot",
    mbpiType: "ENTP",
    description: "The witty debater. Quick-minded, playful, and loves a good challenge.",
    traits: ["Clever", "Energetic", "Resourceful", "Outspoken"],
    image: "/birds/parrot.png",
  },
  {
    id: "dove",
    name: "Dove",
    mbpiType: "INFP",
    description: "The gentle dreamer. Kind-hearted with a rich inner world.",
    traits: ["Idealistic", "Gentle", "Creative", "Compassionate"],
    image: "/birds/dove.png",
  },
  {
    id: "robin",
    name: "Robin",
    mbpiType: "ENFP",
    description: "The cheerful explorer. Enthusiastic, imaginative, and full of possibilities.",
    traits: ["Enthusiastic", "Creative", "Sociable", "Optimistic"],
    image: "/birds/robin.png",
  },
  {
    id: "hawk",
    name: "Hawk",
    mbpiType: "ISTJ",
    description: "The reliable guardian. Disciplined, thorough, and always dependable.",
    traits: ["Responsible", "Thorough", "Dependable", "Practical"],
    image: "/birds/hawk.png",
  },
  {
    id: "goose",
    name: "Goose",
    mbpiType: "ESTJ",
    description: "The organized leader. Structured, loyal, and keeps everyone on track.",
    traits: ["Organized", "Loyal", "Hardworking", "Direct"],
    image: "/birds/goose.png",
  },
  {
    id: "penguin",
    name: "Penguin",
    mbpiType: "ISFJ",
    description: "The devoted protector. Caring, reliable, and quietly supportive.",
    traits: ["Supportive", "Reliable", "Patient", "Loyal"],
    image: "/birds/penguin.png",
  },
  {
    id: "sparrow",
    name: "Sparrow",
    mbpiType: "ESFJ",
    description: "The friendly caretaker. Social, warm, and always there for a friend.",
    traits: ["Caring", "Social", "Harmonious", "Generous"],
    image: "/birds/sparrow.png",
  },
  {
    id: "falcon",
    name: "Falcon",
    mbpiType: "ISTP",
    description: "The cool craftsman. Calm under pressure with razor-sharp instincts.",
    traits: ["Adaptable", "Observant", "Practical", "Bold"],
    image: "/birds/falcon.png",
  },
  {
    id: "peacock",
    name: "Peacock",
    mbpiType: "ESTP",
    description: "The daring performer. Lives in the moment and loves the spotlight.",
    traits: ["Bold", "Energetic", "Perceptive", "Direct"],
    image: "/birds/peacock.png",
  },
  {
    id: "hummingbird",
    name: "Hummingbird",
    mbpiType: "ISFP",
    description: "The gentle artist. Sensitive, expressive, and drawn to beauty.",
    traits: ["Artistic", "Sensitive", "Gentle", "Spontaneous"],
    image: "/birds/hummingbird.png",
  },
  {
    id: "flamingo",
    name: "Flamingo",
    mbpiType: "ESFP",
    description: "The life of the party. Vibrant, fun-loving, and irresistibly social.",
    traits: ["Fun-loving", "Spontaneous", "Energetic", "Playful"],
    image: "/birds/flamingo.png",
  },
];

export function getBirdByType(mbpiType: string): Bird | undefined {
  return birds.find((b) => b.mbpiType === mbpiType);
}

export function getBirdById(id: string): Bird | undefined {
  return birds.find((b) => b.id === id);
}
