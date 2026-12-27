import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

function App() {
  const [message, setMessage] = useState("読み込み中…");
  const [check, setCheck] = useState("読み込み中…");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("つながりませんでした"));

    fetch(`${API_URL}/api/session_check`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setCheck(data.check ?? "覚えてない"))
      .catch(() => setCheck("つながりませんでした"));
  }, []);

  const remember = () => {
    fetch(`${API_URL}/api/session_check`, {
      method: "POST",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setCheck(data.message))
      .catch(() => setCheck("つながりませんでした"));
  };

  return (
    <main>
      <h1>卒制 制作途中</h1>
      <p>只今準備中</p>
      <p>APIからの返事：{message}</p>
      <p>セッション： {check}</p>
      <button onClick={remember}>覚えさせる</button>
    </main>
  );
}
export default App;
