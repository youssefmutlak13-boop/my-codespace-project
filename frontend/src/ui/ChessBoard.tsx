const files = ["a", "b", "c", "d", "e", "f", "g", "h"];

export function ChessBoard() {
  return (
    <section className="board">
      {Array.from({ length: 8 }).map((_, rankIndex) => {
        const rank = 8 - rankIndex;
        return files.map((file, fileIndex) => {
          const isDark = (rankIndex + fileIndex) % 2 === 1;
          return (
            <div
              key={`${file}${rank}`}
              className={`square ${isDark ? "dark" : "light"}`}
              aria-label={`Square ${file}${rank}`}
            />
          );
        });
      })}
    </section>
  );
}
