export function Header() {
  return (
    <header className="header">
      <div>
        <h1>Ultimate Chess</h1>
        <p>Bullet · Blitz · Rapid · Classical</p>
      </div>
      <div className="header-actions">
        <button className="btn">Play</button>
        <button className="btn secondary">Analyze</button>
      </div>
    </header>
  );
}
