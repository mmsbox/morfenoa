import "./Hero.css";
const quiz = {
  id: 1,
  subjects: ["蛾の目", "スマートフォン"],
};

function Hero() {
  return (
    <section className="hero">
      <h1>
        ひらめきを、
        <br />
        コレクションしよう。
      </h1>
      <p className="hero-subjects">
        {quiz.subjects[0]} × {quiz.subjects[1]}
      </p>
      <a className="hero-button" href={`/quizzes/${quiz.id}`}>
        クイズに挑戦する
      </a>
    </section>
  );
}

export default Hero;
