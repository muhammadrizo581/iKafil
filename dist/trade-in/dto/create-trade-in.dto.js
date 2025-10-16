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
exports.CreateTradeInDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateTradeInDto {
    old_device_id;
    new_device_id;
    estimated_value;
    approved;
    difference_amount;
}
exports.CreateTradeInDto = CreateTradeInDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: "Eski qurilma ID (devices jadvalidan)",
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTradeInDto.prototype, "old_device_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 25,
        description: "Yangi qurilma ID (devices jadvalidan)",
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateTradeInDto.prototype, "new_device_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 500.0,
        description: "Eski qurilmaning taxminiy qiymati (UZS yoki USD formatida)",
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDecimal)(),
    __metadata("design:type", Number)
], CreateTradeInDto.prototype, "estimated_value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: false,
        required: false,
        description: "Admin tomonidan tasdiqlanganmi (optional)",
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTradeInDto.prototype, "approved", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 150.0,
        required: false,
        description: "Yangi va eski qurilmalar orasidagi farq summasi",
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDecimal)(),
    __metadata("design:type", Number)
], CreateTradeInDto.prototype, "difference_amount", void 0);
//# sourceMappingURL=create-trade-in.dto.js.map