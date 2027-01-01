import { Routes, Route } from "react-router";
import Hero from "./components/Hero";
import Layout from "./components/Layout";
import QuizPage from "./pages/QuizPage";
import AnswerPage from "./pages/AnswerPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/quizzes/:id" element={<QuizPage />} />
        <Route path="/quizzes/:id/answer" element={<AnswerPage />} />
      </Routes>
    </Layout>
  );
}
export default App;
