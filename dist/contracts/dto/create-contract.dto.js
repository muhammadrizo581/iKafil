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
exports.CreateContractDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const client_1 = require("@prisma/client");
class CreateContractDto {
    buyer_id;
    device_id;
    admin_id;
    plan_id;
    trade_in_id;
    total_price;
    monthly_payment;
    remaining_balance;
    duration_months;
    status;
    start_date;
    end_date;
    is_trade_in;
}
exports.CreateContractDto = CreateContractDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Buyer user ID", example: 1 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "buyer_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Device ID linked to the contract", example: 5 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "device_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Admin ID who created the contract",
        example: 2,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "admin_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Installment plan ID",
        example: 3,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "plan_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Trade-in request ID if applicable",
        example: 4,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "trade_in_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Total price of the contract",
        example: "1200.5",
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "total_price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Monthly payment amount", example: "100.42" }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "monthly_payment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Remaining balance", example: "800.25" }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "remaining_balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Duration in months", example: 12 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateContractDto.prototype, "duration_months", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Contract status",
        enum: client_1.ContractStatus,
        default: client_1.ContractStatus.active,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.ContractStatus),
    __metadata("design:type", String)
], CreateContractDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Start date of the contract",
        example: "2025-10-07T00:00:00Z",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateContractDto.prototype, "start_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "End date of the contract",
        example: "2026-10-07T00:00:00Z",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateContractDto.prototype, "end_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Whether this contract involves trade-in",
        example: false,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateContractDto.prototype, "is_trade_in", void 0);
//# sourceMappingURL=create-contract.dto.js.map