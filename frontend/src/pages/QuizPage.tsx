import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

import Button from "../components/Button";

type Subject = {
  name: string;
  image_url: string | null;
};

type Hint = {
  step: number;
  content: string;
};

function QuizPage() {
  const params = useParams();
  const [title, setTitle] = useState("読み込み中...");

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [hints, setHints] = useState<Hint[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadQuiz() {
      const response = await fetch(`${API_URL}/api/quizzes/${params.id}`);
      if (!response.ok) {
        setNotFound(true);
        return;
      }
      const quiz = await response.json();
      setTitle(quiz.title);
      setSubjects(quiz.subjects);
    }

    loadQuiz();
  }, [params.id]);

  async function openHint() {
    const response = await fetch(
      `${API_URL}/api/quizzes/${params.id}/hints/${hints.length + 1}`,
    );
    const hint = await response.json();
    setHints([...hints, hint]);
  }

  if (notFound) {
    return <p>クイズが見つかりませんでした</p>;
  }

  return (
    <>
      <h1>
        クイズ {params.id}番 {title}
      </h1>

      {subjects.map((subject) => (
        <div key={subject.name}>
          {subject.image_url && <img src={subject.image_url} alt="" />}
          <p>{subject.name}</p>
        </div>
      ))}
      {hints.map((hint) => (
        <p key={hint.step}>{hint.content}</p>
      ))}
      {hints.length < 3 && (
        <Button label="ヒントを開く" variant="main" onClick={openHint} />
      )}
      <Link to={`/quizzes/${params.id}/answer`}>答えを見る</Link>
    </>
  );
}

export default QuizPage;
