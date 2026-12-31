import { useParams } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

type Subject = {
  name: string;
  image_url: string | null;
};

function QuizPage() {
  const params = useParams();
  const [title, setTitle] = useState("読み込み中...");

  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    async function loadQuiz() {
      const response = await fetch(`${API_URL}/api/quizzes/${params.id}`);
      const quiz = await response.json();
      setTitle(quiz.title);
      setSubjects(quiz.subjects);
    }

    loadQuiz();
  }, [params.id]);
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
    </>
  );
}

export default QuizPage;
