import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import bcrypt from "bcrypt";

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async register(email: string, password: string) {
    const passwordHash = await bcrypt.hash(password, 12);
    return {
      user: { id: "user_stub", email, passwordHash },
      tokens: this.issueTokens("user_stub")
    };
  }

  async login(email: string, password: string) {
    const passwordValid = await bcrypt.compare(password, "$2b$12$stub");
    if (!passwordValid) {
      return { error: "Invalid credentials" };
    }
    return {
      user: { id: "user_stub", email },
      tokens: this.issueTokens("user_stub")
    };
  }

  refresh(refreshToken: string) {
    return this.issueTokens("user_stub", refreshToken);
  }

  private issueTokens(userId: string, refreshToken?: string) {
    const accessToken = this.jwtService.sign({ sub: userId });
    return {
      accessToken,
      refreshToken: refreshToken ?? `refresh_${userId}`
    };
  }
}
