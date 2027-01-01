import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

import Button from "../components/Button";
import GlassOrb from "../components/GlassOrb";

import "./AnswerPage.css";

type Source = {
  title: string;
  url: string;
};

type Subject = {
  name: string;
};

function AnswerPage() {
  const params = useParams();
  const navigate = useNavigate();
  const [headline, setHeadline] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  const [notFound, setNotFound] = useState(false);

  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    async function loadAnswer() {
      const response = await fetch(
        `${API_URL}/api/quizzes/${params.id}/answer`,
      );
      if (!response.ok) {
        setNotFound(true);
        return;
      }

      const answer = await response.json();
      setHeadline(answer.headline);
      setExplanation(answer.explanation);
      setSources(answer.sources);

      const quizResponse = await fetch(`${API_URL}/api/quizzes/${params.id}`);
      const quiz = await quizResponse.json();
      setSubjects(quiz.subjects);
    }

    loadAnswer();
  }, [params.id]);

  async function openNextQuiz() {
    const response = await fetch(
      `${API_URL}/api/quizzes/random?exclude=${params.id}`,
    );
    const quiz = await response.json();
    navigate(`/quizzes/${quiz.id}`);
  }

  if (notFound) {
    return <p>クイズが見つかりませんでした</p>;
  }

  return (
    <article className="answer">
      <div className="quiz-subjects">
        <GlassOrb stage={4} quizId={Number(params.id)} />
        {subjects.map((subject) => (
          <div className="quiz-subject" key={subject.name}>
            <p>{subject.name}</p>
          </div>
        ))}
      </div>
      <div className="answer-body">
        <div>
          <p className="answer-found">Found it!</p>
          <h1>{headline}</h1>
        </div>
        <p className="answer-explanation">{explanation}</p>
        <section className="answer-sources">
          <h2>出典・参考資料</h2>
          <ul>
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url}>{source.title}</a>
              </li>
            ))}
          </ul>
        </section>

        <div className="quiz-actions">
          <Button label="図鑑にしまう" variant="main" onClick={() => {}} />
          <Button label="次のクイズへ" variant="sub" onClick={openNextQuiz} />
        </div>
      </div>
    </article>
  );
}

export default AnswerPage;
