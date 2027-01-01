import { useParams } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

import GlassOrb from "../components/GlassOrb";

import "./AnswerPage.css";

type Source = {
  title: string;
  url: string;
};

function AnswerPage() {
  const params = useParams();
  const [headline, setHeadline] = useState("");
  const [sources, setSources] = useState<Source[]>([]);

  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    async function loadAnswer() {
      const response = await fetch(
        `${API_URL}/api/quizzes/${params.id}/answer`,
      );
      const answer = await response.json();
      setHeadline(answer.headline);
      setExplanation(answer.explanation);
      setSources(answer.sources);
    }

    loadAnswer();
  }, [params.id]);

  return (
    <article className="answer">
      <div className="quiz-subjects">
        <GlassOrb stage={4} quizId={Number(params.id)} />
      </div>
      <h1>{headline}</h1>
      <p>{explanation}</p>
      <h2>出典・参考資料</h2>
      <ul>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url}>{source.title}</a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default AnswerPage;
