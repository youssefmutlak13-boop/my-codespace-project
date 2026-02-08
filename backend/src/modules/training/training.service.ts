import { Injectable } from "@nestjs/common";

@Injectable()
export class TrainingService {
  buildPlan(userId: string) {
    return {
      userId,
      focusAreas: ["endgames", "tactics", "time management"],
      nextSession: { type: "puzzle_rush", targetScore: 20 }
    };
  }
}
