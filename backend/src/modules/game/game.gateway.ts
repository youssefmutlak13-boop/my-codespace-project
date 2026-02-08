import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import type { Server, Socket } from "socket.io";
import { GameService } from "./game.service";

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class GameGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly gameService: GameService) {}

  @SubscribeMessage("game.join")
  joinGame(@MessageBody() payload: { gameId: string }, @ConnectedSocket() socket: Socket) {
    socket.join(payload.gameId);
    return { event: "game.state", data: this.gameService.getGame(payload.gameId) };
  }

  @SubscribeMessage("game.move")
  makeMove(
    @MessageBody() payload: { gameId: string; move: string },
    @ConnectedSocket() socket: Socket
  ) {
    const result = this.gameService.makeMove(payload.gameId, payload.move, socket.id);
    this.server.to(payload.gameId).emit("game.state", result);
    return result;
  }
}
