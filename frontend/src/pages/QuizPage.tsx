import { useParams } from "react-router";
import { useEffect, useState } from "react";

function QuizPage() {
  const params = useParams();
  const [title, setTitle] = useState("読み込み中...");

  useEffect(() => {
    async function loadQuiz() {
      const response = await fetch(
        `http://localhost:3000/api/quizzes/${params.id}`,
      );
      const quiz = await response.json();
      setTitle(quiz.title);
    }

    loadQuiz();
  }, [params.id]);
  return (
    <h1>
      クイズ {params.id}番 {title}
    </h1>
  );
}

export default QuizPage;
