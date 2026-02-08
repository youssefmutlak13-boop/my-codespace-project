import { Injectable } from "@nestjs/common";

@Injectable()
export class StockfishService {
  async analyze(fen: string) {
    return {
      fen,
      depth: 18,
      bestMove: "e2e4",
      evaluation: "+0.3"
    };
  }

  async play(fen: string, skill: number) {
    return {
      fen,
      skill,
      move: "g8f6"
    };
  }
}
