import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

import Button from "../components/Button";
import GlassOrb from "../components/GlassOrb";
import WonderIcon from "../components/icons/WonderIcon";

import "./QuizPage.css";

type Subject = {
  name: string;
};

type Hint = {
  step: number;
  content: string;
};

const hintLabels = [
  "ヒントを開く",
  "もう1つヒントを開く",
  "最後のヒントを開く",
];

function QuizPage() {
  const params = useParams();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [hints, setHints] = useState<Hint[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadQuiz() {
      const response = await fetch(`${API_URL}/api/quizzes/${params.id}`);
      if (!response.ok) {
        setNotFound(true);
        return;
      }
      const quiz = await response.json();
      setSubjects(quiz.subjects);
    }

    loadQuiz();
  }, [params.id]);

  async function openHint() {
    if (isLoading) return;
    setIsLoading(true);
    const response = await fetch(
      `${API_URL}/api/quizzes/${params.id}/hints/${hints.length + 1}`,
    );
    const hint = await response.json();
    setHints([...hints, hint]);
    setIsLoading(false);
  }

  if (notFound) {
    return <p>クイズが見つかりませんでした</p>;
  }

  return (
    <section className="quiz">
      <div>
        <h1 className="quiz-question">この2つのつながりは？</h1>

        <div className="quiz-subjects">
          <GlassOrb stage={hints.length} quizId={Number(params.id)} />
          {subjects.map((subject) => (
            <div className="quiz-subject" key={subject.name}>
              <p>{subject.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="quiz-side">
        {hints.length === 0 && <WonderIcon name="hint" size={88} />}
        {hints.map((hint) => (
          <div className="quiz-hint" key={hint.step}>
            <p className="quiz-hint-label">Hint {hint.step}</p>
            <p>{hint.content}</p>
          </div>
        ))}
        <div className="quiz-actions">
          {hints.length < 3 && (
            <Button
              label={hintLabels[hints.length]}
              variant="main"
              onClick={openHint}
            />
          )}
          <Link
            to={`/quizzes/${params.id}/answer`}
            className={
              hints.length < 3 ? "button button-sub" : "button button-main"
            }
          >
            答えを見る
          </Link>
        </div>
      </div>
    </section>
  );
}

export default QuizPage;
