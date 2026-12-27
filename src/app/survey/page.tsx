"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { options, questions } from "@/data/questions";

export default function SurveyPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);

  const step = answers.length;
  const isDone = step === questions.length;

  return (
    <main>
      <div className="h-2 bg-muted">
        <div
          className="h-full origin-left bg-brand"
          style={{ scale: `${step / questions.length} 1` }}
        />
      </div>
      <div className="mx-auto w-full max-w-md p-10">
        {!isStarted && <Start onStart={() => setIsStarted(true)} />}
        {isStarted && !isDone && (
          <Question
            text={questions[step]}
            onAnswer={(answer) => setAnswers([...answers, answer])}
          />
        )}
        {isDone && <Result answers={answers} />}
      </div>
    </main>
  );
}

function Start({ onStart }: { onStart: () => void }) {
  return (
    <div className="space-y-6 text-center">
      <h1 className="text-3xl font-bold">나의 공부 방식</h1>
      <p>질문 세 개에 답해 보세요</p>
      <Button size="lg" onClick={onStart}>
        시작하기
      </Button>
    </div>
  );
}

type QuestionProps = { text: string; onAnswer: (answer: string) => void };

function Question({ text, onAnswer }: QuestionProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{text}</h2>
      <ul className="space-y-3">
        {options.map((option) => (
          <li key={option}>
            <button
              type="button"
              onClick={() => onAnswer(option)}
              className="w-full rounded-xl border border-border bg-white p-4 text-left"
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Result({ answers }: { answers: string[] }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">설문 결과</h2>
      <ul className="space-y-3">
        {answers.map((answer, index) => (
          <li
            key={questions[index]}
            className="rounded-xl border border-border bg-white p-4"
          >
            <p>{questions[index]}</p>
            <p className="font-bold text-brand">{answer}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
