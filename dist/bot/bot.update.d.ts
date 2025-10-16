import { Context, Telegraf } from "telegraf";
import { BotService } from "./bot.service";
import { AuthService } from "../auth/auth.service";
import { UsersService } from "../users/users.service";
interface BotSession {
    step?: string;
    email?: string;
    user?: any;
    accessToken?: string;
}
interface BotContext extends Context {
    session?: BotSession;
}
export declare class BotUpdate {
    private readonly botService;
    private readonly authService;
    private readonly userService;
    private readonly bot;
    constructor(botService: BotService, authService: AuthService, userService: UsersService, bot: Telegraf<BotContext>);
    onStart(ctx: BotContext): Promise<void>;
    onMessage(ctx: BotContext, text: string): Promise<import("@telegraf/types").Message.TextMessage | undefined>;
    showMainMenu(ctx: BotContext, role: string): Promise<void>;
    buyerContracts(ctx: BotContext): Promise<import("@telegraf/types").Message.TextMessage | undefined>;
    buyerPayments(ctx: BotContext): Promise<import("@telegraf/types").Message.TextMessage | undefined>;
    sellerPublished(ctx: BotContext): Promise<void>;
    sellerPending(ctx: BotContext): Promise<void>;
    sellerRejected(ctx: BotContext): Promise<void>;
    sellerSold(ctx: BotContext): Promise<void>;
    private showSellerDevices;
    buyerMenu(ctx: BotContext): Promise<void>;
    sellerMenu(ctx: BotContext): Promise<void>;
    private backBtn;
}
export {};
