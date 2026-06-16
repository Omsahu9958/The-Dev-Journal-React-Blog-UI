import './Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="brand-dot" />
          The Dev Journal
        </div>
        <p className="header-sub">
          React · Node · MongoDB · CSS · DevOps — for students building real things
        </p>
      </div>
    </header>
  );
}

export default Header;
