import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { GameService } from "./game.service";

@Controller("games")
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Post()
  createGame(@Body() body: { mode: string; opponentId?: string }) {
    return this.gameService.createGame(body.mode, body.opponentId);
  }

  @Get(":id")
  getGame(@Param("id") id: string) {
    return this.gameService.getGame(id);
  }

  @Post(":id/analysis")
  analyze(@Param("id") id: string) {
    return this.gameService.requestAnalysis(id);
  }
}
