import { Module } from "@nestjs/common";
import { GameController } from "./game.controller";
import { GameGateway } from "./game.gateway";
import { GameService } from "./game.service";
import { StockfishService } from "./stockfish.service";
import { AntiCheatService } from "./anti-cheat.service";

@Module({
  controllers: [GameController],
  providers: [GameGateway, GameService, StockfishService, AntiCheatService]
})
export class GameModule {}
