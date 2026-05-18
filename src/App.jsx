import { useState } from "react";

const QUESTIONS = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answerIndex: 3,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats",
    ],
    answerIndex: 1,
  },
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HyperText Markdown Language",
      "Hyperloop Machine Language",
      "Helicopters Terminals Motorboats Lamborghinis",
    ],
    answerIndex: 0,
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook (Meta)", "Amazon"],
    answerIndex: 2,
  },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];

  const handleOptionClick = (idx) => {
    setSelectedIndex(idx);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;

    if (selectedIndex === currentQuestion.answerIndex) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    const total = QUESTIONS.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="app">
        <div className="card">
          <h1 className="title">Quiz Completed 🎉</h1>
          <p className="result-score">
            You scored <span>{score}</span> out of <span>{total}</span>
          </p>
          <p className="result-percentage">{percentage}%</p>
          <button className="btn primary" onClick={handleRestart}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="card">
        <div className="progress">
          Question {currentIndex + 1} / {QUESTIONS.length}
        </div>

        <h1 className="title">React Quiz</h1>

        <h2 className="question">{currentQuestion.question}</h2>

        <div className="options">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={idx}
                className={`option ${isSelected ? "selected" : ""}`}
                onClick={() => handleOptionClick(idx)}
              >
                <span className="option-index">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        <div className="actions">
          <button
            className="btn primary"
            onClick={handleNext}
            disabled={selectedIndex === null}
          >
            {currentIndex + 1 === QUESTIONS.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
