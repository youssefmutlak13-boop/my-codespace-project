import { ChessBoard } from "./ChessBoard";
import { GameSidebar } from "./GameSidebar";
import { Header } from "./Header";

export function App() {
  return (
    <div className="app">
      <Header />
      <main className="layout">
        <ChessBoard />
        <GameSidebar />
      </main>
    </div>
  );
}
