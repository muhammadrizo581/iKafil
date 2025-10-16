import type { Response } from "express";
import { AuthService } from "./auth.service";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { SignInDto } from "../users/dto/sign-in.dto";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: CreateUserDto): Promise<{
        message: string;
        userId: any;
    }>;
    signIn(dto: SignInDto, res: Response): Promise<{
        accessToken: string;
    }>;
    sendOtp(email: string): Promise<{
        message: string;
    }>;
    verifyOtp(body: {
        email: string;
        otp: string;
    }, res: Response): Promise<{
        accessToken: string;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(body: {
        token: string;
        password: string;
        confirmPassword: string;
    }): Promise<{
        message: string;
    }>;
    refresh(res: Response, refreshToken: string): Promise<{
        accessToken: string;
    }>;
    signOut(res: Response, refreshToken: string): Promise<{
        message: string;
    }>;
    me(userId: number): Promise<any>;
    activate(activationLink: string): Promise<{
        message: string;
    }>;
}
