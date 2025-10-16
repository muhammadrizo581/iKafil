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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotUpdate = void 0;
const nestjs_telegraf_1 = require("nestjs-telegraf");
const telegraf_1 = require("telegraf");
const bot_service_1 = require("./bot.service");
const auth_service_1 = require("../auth/auth.service");
const users_service_1 = require("../users/users.service");
let BotUpdate = class BotUpdate {
    botService;
    authService;
    userService;
    bot;
    constructor(botService, authService, userService, bot) {
        this.botService = botService;
        this.authService = authService;
        this.userService = userService;
        this.bot = bot;
    }
    async onStart(ctx) {
        console.log("Start command triggered", ctx.from?.username);
        ctx.session = { step: "awaiting_email" };
        await ctx.reply("👋 Welcome! Please enter your email to log in:");
    }
    async onMessage(ctx, text) {
        ctx.session ??= {};
        const step = ctx.session.step;
        switch (step) {
            case "awaiting_email":
                ctx.session.email = text.trim().toLowerCase();
                ctx.session.step = "awaiting_otp";
                try {
                    await this.authService.sendOtp(ctx.session.email);
                    await ctx.reply("📩 OTP has been sent to your email. Please enter it:");
                }
                catch (err) {
                    console.error("Failed to send OTP", err);
                    await ctx.reply("❌ Failed to send OTP. Please try again or type /start.");
                }
                break;
            case "awaiting_otp":
                if (!ctx.session.email) {
                    ctx.session.step = "awaiting_email";
                    return await ctx.reply("⚠️ Email missing. Please enter your email:");
                }
                try {
                    const fakeRes = { cookie: () => { } };
                    const { accessToken } = await this.authService.verifyOtp(ctx.session.email, text.trim(), fakeRes);
                    const user = await this.userService.findByEmailOrPhone(ctx.session.email);
                    if (!user)
                        throw new Error("User not found");
                    ctx.session.user = user;
                    ctx.session.accessToken = accessToken;
                    ctx.session.step = "logged_in";
                    await this.showMainMenu(ctx, user.role);
                }
                catch (error) {
                    console.error("OTP verification failed", error);
                    await ctx.reply("❌ Invalid OTP. Please try again or type /start to restart.");
                }
                break;
            default:
                await ctx.reply("⚙️ Type /start to begin or use menu buttons.");
        }
    }
    async showMainMenu(ctx, role) {
        let replyMarkup = null;
        if (role === "buyer") {
            replyMarkup = {
                inline_keyboard: [
                    [{ text: "📜 My Contracts", callback_data: "buyer_contracts" }],
                    [{ text: "💰 My Payments", callback_data: "buyer_payments" }],
                ],
            };
        }
        else if (role === "seller") {
            replyMarkup = {
                inline_keyboard: [
                    [{ text: "✅ Published", callback_data: "seller_published" }],
                    [{ text: "🕓 Pending", callback_data: "seller_pending" }],
                    [{ text: "❌ Rejected", callback_data: "seller_rejected" }],
                    [{ text: "💵 Sold", callback_data: "seller_sold" }],
                ],
            };
        }
        if (replyMarkup) {
            await ctx.reply(`Welcome, ${role.toUpperCase()} 👋`, {
                reply_markup: replyMarkup,
            });
        }
        else {
            await ctx.reply("⚠️ Your role is not supported in this bot.");
        }
    }
    async buyerContracts(ctx) {
        const user = ctx.session?.user;
        if (!user)
            return ctx.reply("⚠️ Please /start to log in first.");
        const contracts = await this.botService.getBuyerContracts(user.id);
        if (!contracts.length)
            return ctx.reply("📭 You have no contracts yet.", this.backBtn("buyer_menu"));
        for (const c of contracts) {
            await ctx.reply(`📄 <b>Contract #${c.contractNumber}</b>\n` +
                `Device: ${c.device?.name ?? "N/A"}\n` +
                `💰 Total: ${c.totalPrice}\n` +
                `📅 Monthly: ${c.monthlyPayment}\n` +
                `📊 Status: ${c.status}`, { parse_mode: "HTML" });
        }
        await ctx.reply("🔙 Back to menu", this.backBtn("buyer_menu"));
    }
    async buyerPayments(ctx) {
        const user = ctx.session?.user;
        if (!user)
            return ctx.reply("⚠️ Please /start to log in first.");
        const payments = await this.botService.getBuyerPayments(user.id);
        if (!payments.length)
            return ctx.reply("💸 You have no payments yet.", this.backBtn("buyer_menu"));
        for (const p of payments) {
            await ctx.reply(`💰 <b>Payment #${p.id}</b>\n` +
                `Contract: ${p.contractNumber ?? "N/A"}\n` +
                `Amount: ${p.amount}\n` +
                `Method: ${p.method}\n` +
                `Status: ${p.status}`, { parse_mode: "HTML" });
        }
        await ctx.reply("🔙 Back to menu", this.backBtn("buyer_menu"));
    }
    async sellerPublished(ctx) {
        await this.showSellerDevices(ctx, "published");
    }
    async sellerPending(ctx) {
        await this.showSellerDevices(ctx, "pending");
    }
    async sellerRejected(ctx) {
        await this.showSellerDevices(ctx, "rejected");
    }
    async sellerSold(ctx) {
        await this.showSellerDevices(ctx, "sold");
    }
    async showSellerDevices(ctx, status) {
        const user = ctx.session?.user;
        if (!user)
            return ctx.reply("⚠️ Please /start to log in first.");
        const devices = await this.botService.getSellerDevices(user.id, status);
        if (!devices.length)
            return ctx.reply("📭 No devices found.", this.backBtn("seller_menu"));
        for (const d of devices) {
            await ctx.reply(`🛍️ <b>${d.name}</b>\n` +
                `💵 Price: ${d.price}\n` +
                `📦 Status: ${d.status}\n` +
                `🌍 Region: ${d.region?.name ?? "N/A"}`, { parse_mode: "HTML" });
        }
        await ctx.reply("🔙 Back to menu", this.backBtn("seller_menu"));
    }
    async buyerMenu(ctx) {
        await this.showMainMenu(ctx, "buyer");
    }
    async sellerMenu(ctx) {
        await this.showMainMenu(ctx, "seller");
    }
    backBtn(menu) {
        return {
            reply_markup: {
                inline_keyboard: [[{ text: "🔙 Back to Menu", callback_data: menu }]],
            },
        };
    }
};
exports.BotUpdate = BotUpdate;
__decorate([
    (0, nestjs_telegraf_1.Start)(),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onStart", null);
__decorate([
    (0, nestjs_telegraf_1.On)("text"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __param(1, (0, nestjs_telegraf_1.Message)("text")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onMessage", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("buyer_contracts"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "buyerContracts", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("buyer_payments"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "buyerPayments", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("seller_published"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "sellerPublished", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("seller_pending"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "sellerPending", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("seller_rejected"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "sellerRejected", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("seller_sold"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "sellerSold", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("buyer_menu"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "buyerMenu", null);
__decorate([
    (0, nestjs_telegraf_1.Action)("seller_menu"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "sellerMenu", null);
exports.BotUpdate = BotUpdate = __decorate([
    (0, nestjs_telegraf_1.Update)(),
    __param(3, (0, nestjs_telegraf_1.InjectBot)()),
    __metadata("design:paramtypes", [bot_service_1.BotService,
        auth_service_1.AuthService,
        users_service_1.UsersService,
        telegraf_1.Telegraf])
], BotUpdate);
//# sourceMappingURL=bot.update.js.map