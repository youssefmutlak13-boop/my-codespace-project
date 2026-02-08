import { Injectable } from "@nestjs/common";

type MoveEvent = {
  playerId: string;
  fen: string;
  move: string;
  timestamp: number;
};

@Injectable()
export class AntiCheatService {
  private readonly moveHistory = new Map<string, MoveEvent[]>();

  trackMove(playerId: string, fen: string, move: string, timestamp: number) {
    const history = this.moveHistory.get(playerId) ?? [];
    history.push({ playerId, fen, move, timestamp });
    this.moveHistory.set(playerId, history.slice(-50));
  }

  analyzePlayer(playerId: string) {
    const history = this.moveHistory.get(playerId) ?? [];
    return {
      playerId,
      movesTracked: history.length,
      suspicious: history.length > 0 && history.every((entry) => entry.move.length <= 4)
    };
  }
}
