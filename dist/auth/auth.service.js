"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcrypt"));
const config_1 = require("@nestjs/config");
const users_service_1 = require("../users/users.service");
const jwt_service_1 = require("../jwt/jwt.service");
const prisma_service_1 = require("../prisma/prisma.service");
const mail_service_1 = require("../mail/mail.service");
const uuid_1 = __importDefault(require("uuid"));
let AuthService = class AuthService {
    usersService;
    jwtService;
    prisma;
    config;
    mail;
    constructor(usersService, jwtService, prisma, config, mail) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.prisma = prisma;
        this.config = config;
        this.mail = mail;
    }
    async register(dto) {
        const existing = await this.usersService.findByEmailOrPhone(dto.email);
        console.log(existing);
        if (existing)
            throw new common_1.BadRequestException("Email already registered");
        const activationLink = uuid_1.default.v4();
        await this.mail.sendMail(dto.email, activationLink);
        const user = await this.usersService.createUser(dto, activationLink);
        return { message: "User registered successfully", userId: user.id };
    }
    async activate(activationLink) {
        const user = await this.prisma.users.findFirst({
            where: { activation_link: activationLink },
        });
        if (!user)
            throw new common_1.BadRequestException("Invalid activation link");
        await this.prisma.users.update({
            where: { id: user.id },
            data: { is_active: true, activation_link: null },
        });
        return { message: "Account activated successfully" };
    }
    async signIn(dto, res) {
        const user = await this.usersService.findByEmailOrPhone(dto.email);
        if (!user)
            throw new common_1.UnauthorizedException("Invalid credentials");
        const valid = await bcrypt.compare(dto.password, user.password);
        if (!valid)
            throw new common_1.UnauthorizedException("Invalid credentials");
        if (!user.is_active)
            throw new common_1.ForbiddenException("Please activate your account first");
        const tokens = await this.jwtService.generateTokens(user);
        await this.usersService.updateToken(user.id, tokens.refreshToken);
        res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return { accessToken: tokens.accessToken };
    }
    async sendOtp(emailOrPhone) {
        const user = await this.usersService.findByEmailOrPhone(emailOrPhone);
        if (!user)
            throw new common_1.NotFoundException("User not found");
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = new Date(Date.now() + 5 * 60 * 1000);
        await this.prisma.users.update({
            where: { id: user.id },
            data: { otp_code: otp, otp_expire: expires },
        });
        if (user.email)
            await this.mail.sendOtpMail(user.email, otp);
        return { message: "OTP sent successfully" };
    }
    async verifyOtp(emailOrPhone, otp, res) {
        const user = await this.usersService.findByEmailOrPhone(emailOrPhone);
        if (!user)
            throw new common_1.BadRequestException("Invalid user");
        if (!user.otp_code || user.otp_code !== otp)
            throw new common_1.BadRequestException("Invalid OTP");
        if (user.otp_expire && user.otp_expire < new Date())
            throw new common_1.BadRequestException("OTP expired");
        await this.prisma.users.update({
            where: { id: user.id },
            data: { otp_code: null, otp_expire: null },
        });
        const tokens = await this.jwtService.generateTokens(user);
        await this.usersService.updateToken(user.id, tokens.refreshToken);
        res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return { accessToken: tokens.accessToken };
    }
    async forgetPassword(email) {
        const user = await this.usersService.findByEmailOrPhone(email);
        if (!user)
            throw new common_1.BadRequestException("User not found");
        const token = uuid_1.default.v4();
        const resetLink = `${this.config.get("APP_URL")}/reset-password/${token}`;
        await this.prisma.users.update({
            where: { id: user.id },
            data: { resetLink: token },
        });
        await this.mail.sendResetPasswordMail(user, resetLink);
        return { message: "Password reset link sent to your email" };
    }
    async resetPassword(token, newPassword, confirmNewPassword) {
        if (newPassword !== confirmNewPassword) {
            throw new common_1.BadRequestException("Passwords do not match");
        }
        const user = await this.prisma.users.findFirst({
            where: { resetLink: token },
        });
        if (!user)
            throw new common_1.BadRequestException("Invalid or expired reset token");
        const hashed = await bcrypt.hash(newPassword, 10);
        await this.prisma.users.update({
            where: { id: user.id },
            data: { password: hashed, resetLink: null },
        });
        return { message: "Password reset successfully" };
    }
    async refresh(res, refreshToken) {
        if (!refreshToken)
            throw new common_1.UnauthorizedException("No refresh token");
        const payload = this.jwtService.verifyRefreshToken(refreshToken);
        const user = await this.usersService.findById(payload.id);
        if (!user || user.token !== refreshToken)
            throw new common_1.UnauthorizedException("Invalid refresh token");
        const tokens = await this.jwtService.generateTokens(user);
        await this.usersService.updateToken(user.id, tokens.refreshToken);
        res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return { accessToken: tokens.accessToken };
    }
    async signOut(res, refreshToken) {
        if (!refreshToken)
            throw new common_1.UnauthorizedException("Not logged in");
        const payload = this.jwtService.decodeToken(refreshToken);
        if (payload?.id)
            await this.usersService.updateToken(payload.id, null);
        res.clearCookie("refreshToken");
        return { message: "Signed out successfully" };
    }
    async me(userId) {
        const user = await this.usersService.findById(userId);
        if (!user)
            throw new common_1.NotFoundException("User not found");
        const { password, token, otp_code, otp_expire, resetLink, ...safeUser } = user;
        return safeUser;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_service_1.JwtService,
        prisma_service_1.PrismaService,
        config_1.ConfigService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map