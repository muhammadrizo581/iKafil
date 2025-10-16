import { Response } from "express";
import { ConfigService } from "@nestjs/config";
import { UsersService } from "../users/users.service";
import { JwtService } from "../jwt/jwt.service";
import { PrismaService } from "../prisma/prisma.service";
import { MailService } from "../mail/mail.service";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { SignInDto } from "../users/dto/sign-in.dto";
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly prisma;
    private readonly config;
    private readonly mail;
    constructor(usersService: UsersService, jwtService: JwtService, prisma: PrismaService, config: ConfigService, mail: MailService);
    register(dto: CreateUserDto): Promise<{
        message: string;
        userId: any;
    }>;
    activate(activationLink: string): Promise<{
        message: string;
    }>;
    signIn(dto: SignInDto, res: Response): Promise<{
        accessToken: string;
    }>;
    sendOtp(emailOrPhone: string): Promise<{
        message: string;
    }>;
    verifyOtp(emailOrPhone: string, otp: string, res: Response): Promise<{
        accessToken: string;
    }>;
    forgetPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(token: string, newPassword: string, confirmNewPassword: string): Promise<{
        message: string;
    }>;
    refresh(res: Response, refreshToken: string): Promise<{
        accessToken: string;
    }>;
    signOut(res: Response, refreshToken: string): Promise<{
        message: string;
    }>;
    me(userId: number): Promise<any>;
}
