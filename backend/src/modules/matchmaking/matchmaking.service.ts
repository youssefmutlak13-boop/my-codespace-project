import { Injectable } from "@nestjs/common";

type PlayerRating = {
  rating: number;
  deviation: number;
  volatility: number;
};

@Injectable()
export class MatchmakingService {
  findMatch(queue: string, rating: number) {
    return {
      queue,
      ratingBand: [rating - 100, rating + 100],
      estimatedWaitSeconds: 10
    };
  }

  updateGlicko2(player: PlayerRating, opponent: PlayerRating, score: number) {
    return {
      newRating: player.rating + score * 8,
      newDeviation: Math.max(30, player.deviation - 2),
      newVolatility: player.volatility
    };
  }
}
