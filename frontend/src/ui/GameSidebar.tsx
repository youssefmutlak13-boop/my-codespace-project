export function GameSidebar() {
  return (
    <aside className="sidebar">
      <section>
        <h2>Live Game</h2>
        <p>White vs Black · 5+0 · Rated</p>
      </section>
      <section>
        <h3>Analysis</h3>
        <ul>
          <li>Best move: e4</li>
          <li>Evaluation: +0.3</li>
          <li>Blunder risk: Low</li>
        </ul>
      </section>
      <section>
        <h3>Training</h3>
        <p>Next: Tactical puzzle rush (20 puzzles)</p>
      </section>
    </aside>
  );
}
