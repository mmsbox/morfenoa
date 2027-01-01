import { useParams } from "react-router";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function AnswerPage() {
  const params = useParams();
  const [headline, setHeadline] = useState("");
  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    async function loadAnswer() {
      const response = await fetch(
        `${API_URL}/api/quizzes/${params.id}/answer`,
      );
      const answer = await response.json();
      setHeadline(answer.headline);
      setExplanation(answer.explanation);
    }

    loadAnswer();
  }, [params.id]);

  return (
    <>
      <h1>{headline}</h1>
      <p>{explanation}</p>
    </>
  );
}

export default AnswerPage;
