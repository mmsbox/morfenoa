import "./Header.css";

function Header() {
  return (
    <header className="header">
      <p className="logo">
        <a href="/">WonderJar</a>
      </p>
      <nav>
        <a href="/login">ログイン</a>
        <a href="/signup">新規登録</a>
      </nav>
    </header>
  );
}

export default Header;
