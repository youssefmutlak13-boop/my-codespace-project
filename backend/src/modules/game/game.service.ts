import { Injectable } from "@nestjs/common";
import { Chess } from "chess.js";
import { StockfishService } from "./stockfish.service";
import { AntiCheatService } from "./anti-cheat.service";

type GameState = {
  id: string;
  fen: string;
  pgn: string;
  clock: { whiteMs: number; blackMs: number };
  lastMoveAt: number;
};

@Injectable()
export class GameService {
  private readonly games = new Map<string, GameState>();

  constructor(
    private readonly stockfishService: StockfishService,
    private readonly antiCheatService: AntiCheatService
  ) {}

  createGame(mode: string, opponentId?: string) {
    const game = new Chess();
    const id = `game_${Date.now()}`;
    const state: GameState = {
      id,
      fen: game.fen(),
      pgn: game.pgn(),
      clock: { whiteMs: 300000, blackMs: 300000 },
      lastMoveAt: Date.now()
    };
    this.games.set(id, state);
    return { id, mode, opponentId, state };
  }

  getGame(id: string) {
    return this.games.get(id);
  }

  makeMove(id: string, move: string, playerId: string) {
    const state = this.games.get(id);
    if (!state) {
      return { error: "Game not found" };
    }

    const chess = new Chess(state.fen);
    const result = chess.move(move, { sloppy: true });
    if (!result) {
      return { error: "Illegal move" };
    }

    state.fen = chess.fen();
    state.pgn = chess.pgn();
    state.lastMoveAt = Date.now();

    this.antiCheatService.trackMove(playerId, chess.fen(), move, state.lastMoveAt);
    return { state };
  }

  async requestAnalysis(id: string) {
    const state = this.games.get(id);
    if (!state) {
      return { error: "Game not found" };
    }
    const analysis = await this.stockfishService.analyze(state.fen);
    return { analysis };
  }
}
