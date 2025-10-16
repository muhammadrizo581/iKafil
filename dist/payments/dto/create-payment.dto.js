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
exports.CreatePaymentDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class CreatePaymentDto {
    amount;
    payment_date;
    method;
    status;
    contract_id;
}
exports.CreatePaymentDto = CreatePaymentDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "150.00",
        description: "Payment amount (e.g., 150.00)",
    }),
    (0, class_validator_1.IsString)({ message: "amount must be a string" }),
    (0, class_validator_1.IsNotEmpty)({ message: "amount is required" }),
    __metadata("design:type", String)
], CreatePaymentDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "2025-10-08T12:00:00Z",
        description: "Payment date in ISO 8601 format",
    }),
    (0, class_validator_1.IsDateString)({}, { message: "payment_date must be a valid ISO date string" }),
    __metadata("design:type", String)
], CreatePaymentDto.prototype, "payment_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "CASH",
        enum: client_1.PaymentMethod,
        description: "Payment method",
    }),
    (0, class_validator_1.IsEnum)(client_1.PaymentMethod, {
        message: "method must be a valid PaymentMethod enum value",
    }),
    __metadata("design:type", String)
], CreatePaymentDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "PENDING",
        enum: client_1.PaymentStatus,
        description: "Payment status",
    }),
    (0, class_validator_1.IsEnum)(client_1.PaymentStatus, {
        message: "status must be a valid PaymentStatus enum value",
    }),
    __metadata("design:type", String)
], CreatePaymentDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: "Related contract ID",
    }),
    (0, class_validator_1.IsNumber)({}, { message: "contract_id must be a number" }),
    __metadata("design:type", Number)
], CreatePaymentDto.prototype, "contract_id", void 0);
//# sourceMappingURL=create-payment.dto.js.map