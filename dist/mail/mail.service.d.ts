import { ConfigService } from "@nestjs/config";
import { users as User } from "@prisma/client";
export declare class MailService {
    private readonly configService;
    private readonly transporter;
    constructor(configService: ConfigService);
    private send;
    sendMail(mail: string, activationLink: string): Promise<void>;
    sendResetMail(user: User): Promise<void>;
    sendOtpMail(to: string, otp: string): Promise<void>;
    sendResetPasswordMail(user: any, resetLink: string): Promise<void>;
}
