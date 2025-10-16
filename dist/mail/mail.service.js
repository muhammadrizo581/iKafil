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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = __importStar(require("nodemailer"));
let MailService = class MailService {
    configService;
    transporter;
    constructor(configService) {
        this.configService = configService;
        this.transporter = nodemailer.createTransport({
            host: this.configService.get("SMTP_HOST"),
            port: Number(this.configService.get("SMTP_PORT")),
            secure: false,
            auth: {
                user: this.configService.get("SMTP_USER"),
                pass: this.configService.get("SMTP_PASS"),
            },
        });
    }
    async send(mailOptions) {
        try {
            await this.transporter.sendMail(mailOptions);
        }
        catch (error) {
            console.error("Mail sending error:", error);
            throw new common_1.ServiceUnavailableException("Failed to send email, Please retry later!");
        }
    }
    async sendMail(mail, activationLink) {
        const NewactivationLink = `${this.configService.get("APP_URL")}/auth/activate/${activationLink}`;
        const mailOptions = {
            from: this.configService.get("SMTP_FROM"),
            to: mail,
            subject: "Activate Your Account - IKafil",
            html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>Hello!</h2>
          <p>Welcome to <strong>IKafil</strong> — your trusted shop for phones and accessories.</p>
          <p>Please activate your account by clicking the link below:</p>
          <a href="${NewactivationLink}" style="display: inline-block; padding: 10px 20px; color: white; background-color: #007bff; text-decoration: none; border-radius: 5px;">Activate Account</a>
          <p style="margin-top: 20px;">If you did not register on IKafil, please ignore this email.</p>
        </div>
      `,
        };
        await this.send(mailOptions);
    }
    async sendResetMail(user) {
        const resetLink = `${this.configService.get("APP_URL")}/auth/reset-password/${user.resetLink}`;
        const mailOptions = {
            from: this.configService.get("SMTP_FROM"),
            to: user.email,
            subject: "Reset Your Password - IKafil",
            html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>Password Reset Request</h2>
          <p>We received a request to reset your password for your <strong>IKafil</strong> account.</p>
          <p>Click the link below to create a new password:</p>
          <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; color: white; background-color: #dc3545; text-decoration: none; border-radius: 5px;">Reset Password</a>
          <p style="margin-top: 20px;">If you didn’t request a password reset, you can safely ignore this email.</p>
        </div>
      `,
        };
        await this.send(mailOptions);
    }
    async sendOtpMail(to, otp) {
        await this.transporter.sendMail({
            to,
            subject: "Your Login OTP Code",
            html: `<p>Your verification code is: <b>${otp}</b>. It expires in 5 minutes.</p>`,
        });
    }
    async sendResetPasswordMail(user, resetLink) {
        await this.transporter.sendMail({
            to: user.email,
            subject: "Reset your password",
            html: `
      <h3>Hello ${user.full_name}</h3>
      <p>Click the link below to reset your password:</p>
      <a href="${resetLink}">${resetLink}</a>
    `,
        });
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MailService);
//# sourceMappingURL=mail.service.js.map