"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const users_module_1 = require("./users/users.module");
const region_module_1 = require("./region/region.module");
const devices_module_1 = require("./devices/devices.module");
const device_details_module_1 = require("./device-details/device-details.module");
const device_images_module_1 = require("./device-images/device-images.module");
const installment_plans_module_1 = require("./installment-plans/installment-plans.module");
const trade_in_module_1 = require("./trade-in/trade-in.module");
const contracts_module_1 = require("./contracts/contracts.module");
const payments_module_1 = require("./payments/payments.module");
const carts_module_1 = require("./carts/carts.module");
const notifications_module_1 = require("./notifications/notifications.module");
const auth_module_1 = require("./auth/auth.module");
const prisma_module_1 = require("./prisma/prisma.module");
const jwt_module_1 = require("./jwt/jwt.module");
const platform_express_1 = require("@nestjs/platform-express");
const mail_module_1 = require("./mail/mail.module");
const bot_module_1 = require("./bot/bot.module");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                envFilePath: ".env",
                isGlobal: true,
            }),
            platform_express_1.MulterModule.register({
                dest: "./uploads",
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, "..", "uploads"),
                serveRoot: "/uploads",
            }),
            users_module_1.UsersModule,
            region_module_1.RegionModule,
            devices_module_1.DevicesModule,
            device_details_module_1.DeviceDetailsModule,
            device_images_module_1.DeviceImagesModule,
            installment_plans_module_1.InstallmentPlansModule,
            trade_in_module_1.TradeInModule,
            contracts_module_1.ContractsModule,
            payments_module_1.PaymentsModule,
            carts_module_1.CartsModule,
            notifications_module_1.NotificationsModule,
            auth_module_1.AuthModule,
            prisma_module_1.PrismaModule,
            jwt_module_1.JwtModule,
            mail_module_1.MailModule,
            bot_module_1.BotModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map