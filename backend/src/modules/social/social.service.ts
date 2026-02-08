import { Injectable } from "@nestjs/common";

@Injectable()
export class SocialService {
  listFriends(userId: string) {
    return [
      { id: "user_2", name: "Alex" },
      { id: "user_3", name: "Mira" }
    ];
  }
}
