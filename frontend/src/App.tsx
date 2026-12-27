import { useEffect, useState } from "react";
import Header from "./components/Header";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function App() {
  const [message, setMessage] = useState("読み込み中…");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("つながりませんでした"));
  }, []);

  return (
    <>
      <Header />
      <main>
        <h1>卒制 制作途中</h1>
        <p>只今準備中</p>
        <p>APIからの返事：{message}</p>
      </main>
    </>
  );
}
export default App;
