import { Strategy } from "passport-jwt";
import { Request } from "express";
import { JwtPayload, JwtService } from "../../jwt/jwt.service";
declare const RefreshJwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class RefreshJwtStrategy extends RefreshJwtStrategy_base {
    private readonly tokensService;
    constructor(tokensService: JwtService);
    validate(req: Request, payload: JwtPayload): Promise<{
        refreshToken: any;
        id: number;
        email: string;
        role: import("@prisma/client").UserRole;
        isActive: boolean;
    }>;
}
export {};
