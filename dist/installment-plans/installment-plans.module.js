"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InstallmentPlansModule = void 0;
const common_1 = require("@nestjs/common");
const installment_plans_service_1 = require("./installment-plans.service");
const installment_plans_controller_1 = require("./installment-plans.controller");
const prisma_module_1 = require("../prisma/prisma.module");
const jwt_1 = require("@nestjs/jwt");
let InstallmentPlansModule = class InstallmentPlansModule {
};
exports.InstallmentPlansModule = InstallmentPlansModule;
exports.InstallmentPlansModule = InstallmentPlansModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, jwt_1.JwtModule.register({})],
        controllers: [installment_plans_controller_1.InstallmentPlansController],
        providers: [installment_plans_service_1.InstallmentPlansService],
        exports: [installment_plans_service_1.InstallmentPlansService]
    })
], InstallmentPlansModule);
//# sourceMappingURL=installment-plans.module.js.map