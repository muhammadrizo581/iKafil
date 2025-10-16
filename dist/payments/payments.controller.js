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
exports.PaymentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const payments_service_1 = require("./payments.service");
const create_payment_dto_1 = require("./dto/create-payment.dto");
const client_1 = require("@prisma/client");
const getCurrentUserid_1 = require("../common/decorators/getCurrentUserid");
let PaymentsController = class PaymentsController {
    paymentsService;
    constructor(paymentsService) {
        this.paymentsService = paymentsService;
    }
    async create(dto) {
        return this.paymentsService.create(dto);
    }
    async confirmPayment(id) {
        return this.paymentsService.confirmPayment(id);
    }
    async rejectPayment(id, reason) {
        return this.paymentsService.rejectPayment(id, reason);
    }
    async getPaymentsByContract(contract_id) {
        return this.paymentsService.getPaymentsByContract(contract_id);
    }
    getByBuyerIdAndStatus(status, id) {
        return this.paymentsService.getByBuyerIdAndStatus(id, status);
    }
    async findAll() {
        return this.paymentsService.findAll();
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new payment" }),
    (0, swagger_1.ApiBody)({ type: create_payment_dto_1.CreatePaymentDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Payment created successfully",
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_payment_dto_1.CreatePaymentDto]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(":id/confirm"),
    (0, swagger_1.ApiOperation)({ summary: "Confirm a payment by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number, example: 1 }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Payment confirmed successfully",
    }),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "confirmPayment", null);
__decorate([
    (0, common_1.Patch)(":id/reject"),
    (0, swagger_1.ApiOperation)({ summary: "Reject a payment by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number, example: 1 }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                reason: { type: "string", example: "Invalid transaction" },
            },
        },
    }),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)("reason")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "rejectPayment", null);
__decorate([
    (0, common_1.Get)("contract/:contract_id"),
    (0, swagger_1.ApiOperation)({ summary: "Get all payments for a specific contract" }),
    (0, swagger_1.ApiParam)({ name: "contract_id", type: Number, example: 1 }),
    __param(0, (0, common_1.Param)("contract_id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "getPaymentsByContract", null);
__decorate([
    (0, common_1.Get)("own"),
    (0, swagger_1.ApiOperation)({ summary: "Get user payments by status" }),
    (0, swagger_1.ApiQuery)({
        name: "status",
        required: false,
        enum: client_1.PaymentStatus,
        description: "Filter payments by status (e.g. PENDING, COMPLETED, FAILED)",
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of user payments returned successfully",
    }),
    __param(0, (0, common_1.Query)("status")),
    __param(1, (0, getCurrentUserid_1.GetCurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "getByBuyerIdAndStatus", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all payments" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "findAll", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, swagger_1.ApiTags)("Payments"),
    (0, common_1.Controller)("payments"),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService])
], PaymentsController);
//# sourceMappingURL=payments.controller.js.map