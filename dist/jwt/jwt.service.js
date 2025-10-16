"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
let JwtService = class JwtService {
    jwt;
    configService;
    constructor(jwt, configService) {
        this.jwt = jwt;
        this.configService = configService;
    }
    async generateTokens(user) {
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            isActive: user.is_active,
        };
        const accessSecret = this.configService.get("ACCESS_SECRET");
        const refreshSecret = this.configService.get("REFRESH_SECRET");
        const accessTime = this.configService.get("ACCESS_TIME") || "15m";
        const refreshTime = this.configService.get("REFRESH_TIME") || "7d";
        const [accessToken, refreshToken] = await Promise.all([
            this.jwt.signAsync(payload, {
                secret: accessSecret,
                expiresIn: accessTime,
            }),
            this.jwt.signAsync(payload, {
                secret: refreshSecret,
                expiresIn: refreshTime,
            }),
        ]);
        return { accessToken, refreshToken };
    }
    verifyAccessToken(token) {
        try {
            const secret = this.configService.get("ACCESS_SECRET");
            return this.jwt.verify(token, { secret });
        }
        catch {
            throw new common_1.UnauthorizedException("Invalid access token");
        }
    }
    verifyRefreshToken(token) {
        try {
            const secret = this.configService.get("REFRESH_SECRET");
            return this.jwt.verify(token, { secret });
        }
        catch {
            throw new common_1.UnauthorizedException("Invalid refresh token");
        }
    }
    decodeToken(token) {
        return this.jwt.decode(token);
    }
};
exports.JwtService = JwtService;
exports.JwtService = JwtService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService])
], JwtService);
//# sourceMappingURL=jwt.service.js.map