import { GameService } from "../src/modules/game/game.service";
import { StockfishService } from "../src/modules/game/stockfish.service";
import { AntiCheatService } from "../src/modules/game/anti-cheat.service";

describe("GameService", () => {
  it("creates a game and accepts a legal move", () => {
    const service = new GameService(new StockfishService(), new AntiCheatService());
    const game = service.createGame("blitz");
    const result = service.makeMove(game.id, "e4", "player_1");
    expect(result.state?.fen).toBeDefined();
  });
});
