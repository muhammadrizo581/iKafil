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
exports.CreateInstallmentPlanDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateInstallmentPlanDto {
    months;
    percent;
    first_payment_percent;
}
exports.CreateInstallmentPlanDto = CreateInstallmentPlanDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 6,
        description: "Necha oyga bo'lib to'lashga olish",
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateInstallmentPlanDto.prototype, "months", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: "Foiz ko'rsatkichi (raqamda, % belgisi yo'q)",
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateInstallmentPlanDto.prototype, "percent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1000000,
        description: "Birinchi to'lov summasi",
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateInstallmentPlanDto.prototype, "first_payment_percent", void 0);
//# sourceMappingURL=create-installment-plan.dto.js.map