import { JwtService as NestJwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { UserRole, users } from "@prisma/client";
export interface JwtPayload {
    id: number;
    email: string;
    role: UserRole;
    isActive: boolean;
}
export interface JwtPayloadWithRefreshToken extends JwtPayload {
    refreshToken: string;
}
export declare class JwtService {
    private readonly jwt;
    private readonly configService;
    constructor(jwt: NestJwtService, configService: ConfigService);
    generateTokens(user: users): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    verifyAccessToken(token: string): any;
    verifyRefreshToken(token: string): any;
    decodeToken(token: string): any;
}
