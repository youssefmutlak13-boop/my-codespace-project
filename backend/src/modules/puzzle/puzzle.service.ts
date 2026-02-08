import { Injectable } from "@nestjs/common";

@Injectable()
export class PuzzleService {
  getDailyPuzzle() {
    return {
      id: "daily_001",
      fen: "8/8/8/8/8/8/8/8 w - - 0 1",
      solution: ["e2e4"]
    };
  }
}
