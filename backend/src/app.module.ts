import { Module } from "@nestjs/common";
import { AuthModule } from "./modules/auth/auth.module";
import { GameModule } from "./modules/game/game.module";
import { MatchmakingModule } from "./modules/matchmaking/matchmaking.module";
import { PuzzleModule } from "./modules/puzzle/puzzle.module";
import { SocialModule } from "./modules/social/social.module";
import { TrainingModule } from "./modules/training/training.module";

@Module({
  imports: [
    AuthModule,
    GameModule,
    MatchmakingModule,
    PuzzleModule,
    SocialModule,
    TrainingModule
  ]
})
export class AppModule {}
