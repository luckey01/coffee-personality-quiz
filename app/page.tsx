"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityType = "boldAdventurer" | "sweetEnthusiast" | "nightOwl" | "indulgentTreater";

interface Personality {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

interface Answer {
  emoji: string;
  text: string;
  personality: PersonalityType;
}

interface Question {
  emoji: string;
  text: string;
  answers: Answer[];
}

const personalities: Record<PersonalityType, Personality> = {
  boldAdventurer: {
    name: "The Bold Adventurer",
    coffee: "Espresso",
    tagline: "Life's too short for weak coffee. You embrace intensity in everything you do.",
    image: "/espresso.jpg",
  },
  sweetEnthusiast: {
    name: "The Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "You believe life should be savored slowly, with a touch of sweetness.",
    image: "/caramel-latte.jpg",
  },
  nightOwl: {
    name: "The Night Owl",
    coffee: "Red Eye",
    tagline: "When others rest, you're just getting started. Extra caffeine is your superpower.",
    image: "/red-eye.jpg",
  },
  indulgentTreater: {
    name: "The Indulgent Treater",
    coffee: "Mocha",
    tagline: "Why choose between coffee and dessert when you can have both?",
    image: "/mocha.jpg",
  },
};

const questions: Question[] = [
  {
    emoji: "🌅",
    text: "How do you start your mornings?",
    answers: [
      { emoji: "🏃", text: "Up before dawn, ready to conquer the day", personality: "boldAdventurer" },
      { emoji: "☀️", text: "Slowly, enjoying the quiet moments", personality: "sweetEnthusiast" },
      { emoji: "😴", text: "What morning? I'm still awake from last night", personality: "nightOwl" },
      { emoji: "🍳", text: "With a delicious breakfast treat", personality: "indulgentTreater" },
    ],
  },
  {
    emoji: "📚",
    text: "What's your ideal weekend activity?",
    answers: [
      { emoji: "🧗", text: "Adventure sports or hiking", personality: "boldAdventurer" },
      { emoji: "🌸", text: "Picnic in the park with friends", personality: "sweetEnthusiast" },
      { emoji: "🎮", text: "Gaming or movie marathon until 3am", personality: "nightOwl" },
      { emoji: "🧁", text: "Trying a new bakery or restaurant", personality: "indulgentTreater" },
    ],
  },
  {
    emoji: "🎵",
    text: "What type of music gets you going?",
    answers: [
      { emoji: "🎸", text: "Rock or high-energy beats", personality: "boldAdventurer" },
      { emoji: "🎹", text: "Soft acoustic or jazz", personality: "sweetEnthusiast" },
      { emoji: "🎧", text: "Electronic or lo-fi beats", personality: "nightOwl" },
      { emoji: "🎤", text: "Feel-good pop hits", personality: "indulgentTreater" },
    ],
  },
  {
    emoji: "✈️",
    text: "Your dream vacation destination?",
    answers: [
      { emoji: "🏔️", text: "Mountain climbing in Patagonia", personality: "boldAdventurer" },
      { emoji: "🏖️", text: "Relaxing beach resort", personality: "sweetEnthusiast" },
      { emoji: "🌃", text: "Tokyo nightlife and neon lights", personality: "nightOwl" },
      { emoji: "🇮🇹", text: "Food tour through Italy", personality: "indulgentTreater" },
    ],
  },
  {
    emoji: "🎬",
    text: "Pick a movie genre:",
    answers: [
      { emoji: "💥", text: "Action/Adventure", personality: "boldAdventurer" },
      { emoji: "💕", text: "Romantic Comedy", personality: "sweetEnthusiast" },
      { emoji: "👻", text: "Horror/Thriller", personality: "nightOwl" },
      { emoji: "🍿", text: "Comedy", personality: "indulgentTreater" },
    ],
  },
  {
    emoji: "🐾",
    text: "If you were an animal, you'd be:",
    answers: [
      { emoji: "🦁", text: "A lion - bold and fearless", personality: "boldAdventurer" },
      { emoji: "🦋", text: "A butterfly - gentle and free", personality: "sweetEnthusiast" },
      { emoji: "🦉", text: "An owl - wise night creature", personality: "nightOwl" },
      { emoji: "🐻", text: "A bear - loves treats and naps", personality: "indulgentTreater" },
    ],
  },
];

type Scores = Record<PersonalityType, number>;

export default function Home() {
  const [quizState, setQuizState] = useState<"intro" | "questions" | "results">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Scores>({
    boldAdventurer: 0,
    sweetEnthusiast: 0,
    nightOwl: 0,
    indulgentTreater: 0,
  });
  const [result, setResult] = useState<PersonalityType | null>(null);

  const startQuiz = () => {
    setQuizState("questions");
    setCurrentQuestion(0);
    setScores({
      boldAdventurer: 0,
      sweetEnthusiast: 0,
      nightOwl: 0,
      indulgentTreater: 0,
    });
  };

  const handleAnswer = (personality: PersonalityType) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winner = (Object.entries(newScores) as [PersonalityType, number][])
        .reduce((a, b) => (b[1] > a[1] ? b : a))[0];
      setResult(winner);
      setQuizState("results");
    }
  };

  const retakeQuiz = () => {
    setQuizState("intro");
    setCurrentQuestion(0);
    setScores({
      boldAdventurer: 0,
      sweetEnthusiast: 0,
      nightOwl: 0,
      indulgentTreater: 0,
    });
    setResult(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-lg p-8">
        {quizState === "intro" && (
          <div className="text-center">
            <div className="text-6xl mb-6">☕</div>
            <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-lora)" }}>
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-lg mb-8 opacity-80">
              Answer 6 fun questions to discover your perfect coffee match!
            </p>
            <button onClick={startQuiz} className="btn-primary text-lg">
              Start Quiz
            </button>
          </div>
        )}

        {quizState === "questions" && (
          <div>
            <div className="flex justify-center gap-2 mb-8">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`progress-dot ${index < currentQuestion ? "completed" : ""} ${index === currentQuestion ? "active" : ""}`}
                />
              ))}
            </div>

            <div className="text-center mb-6">
              <div className="text-4xl mb-4">{questions[currentQuestion].emoji}</div>
              <h2 className="text-xl font-semibold" style={{ fontFamily: "var(--font-lora)" }}>
                {questions[currentQuestion].text}
              </h2>
            </div>

            <div className="space-y-3">
              {questions[currentQuestion].answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.personality)}
                  className="answer-btn flex items-center gap-3"
                >
                  <span className="text-2xl">{answer.emoji}</span>
                  <span className="text-base">{answer.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {quizState === "results" && result && (
          <div className="text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-lora)" }}>
              You are...
            </h2>
            <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-lora)", color: "var(--accent)" }}>
              {personalities[result].name}
            </h1>
            <p className="text-lg mb-6 opacity-80">
              {personalities[result].tagline}
            </p>

            <div className="relative w-full h-48 mb-4 rounded-2xl overflow-hidden">
              <Image
                src={personalities[result].image}
                alt={personalities[result].coffee}
                fill
                className="object-cover"
              />
            </div>

            <div className="mb-6">
              <p className="text-sm uppercase tracking-wide opacity-60 mb-1">Your perfect coffee</p>
              <p className="text-2xl font-bold" style={{ fontFamily: "var(--font-lora)" }}>
                {personalities[result].coffee}
              </p>
            </div>

            <button onClick={retakeQuiz} className="btn-primary">
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
