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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let PaymentsService = class PaymentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const contract = await this.prisma.contracts.findUnique({
            where: { id: dto.contract_id },
            include: { payment_schedule: true },
        });
        if (!contract) {
            throw new common_1.NotFoundException(`Contract with ID ${dto.contract_id} not found`);
        }
        const schedule = await this.prisma.payment_schedule.findFirst({
            where: { contract_id: dto.contract_id, status: client_1.PaymentStatus.pending },
            orderBy: { due_date: "asc" },
        });
        if (!schedule) {
            throw new common_1.BadRequestException("All payments are already completed.");
        }
        const payment = await this.prisma.payments.create({
            data: {
                contract_id: dto.contract_id,
                amount: dto.amount,
                method: dto.method ?? client_1.PaymentMethod.cash,
                status: client_1.PaymentStatus.pending,
                payment_date: new Date(),
            },
        });
        return {
            message: "Payment created successfully",
            payment,
        };
    }
    async confirmPayment(paymentId) {
        const payment = await this.prisma.payments.findUnique({
            where: { id: paymentId },
        });
        if (!payment)
            throw new common_1.NotFoundException("Payment not found");
        if (payment.status === client_1.PaymentStatus.paid)
            throw new common_1.BadRequestException("Payment already completed");
        const schedule = await this.prisma.payment_schedule.findFirst({
            where: {
                contract_id: payment.contract_id,
                status: client_1.PaymentStatus.pending,
            },
            orderBy: { due_date: "asc" },
        });
        if (!schedule)
            throw new common_1.NotFoundException("No pending schedule found");
        return this.prisma.$transaction(async (tx) => {
            await tx.payments.update({
                where: { id: paymentId },
                data: { status: client_1.PaymentStatus.paid },
            });
            await tx.payment_schedule.update({
                where: { id: schedule.id },
                data: { status: client_1.PaymentStatus.paid },
            });
            const contract = await tx.contracts.findUnique({
                where: { id: payment.contract_id },
            });
            await tx.contracts.update({
                where: { id: payment.contract_id },
                data: {
                    remaining_balance: contract.remaining_balance.toNumber() - payment.amount.toNumber(),
                },
            });
            return { message: "Payment confirmed successfully" };
        });
    }
    async rejectPayment(paymentId, reason) {
        const payment = await this.prisma.payments.findUnique({
            where: { id: paymentId },
        });
        if (!payment)
            throw new common_1.NotFoundException("Payment not found");
        return this.prisma.payments.update({
            where: { id: paymentId },
            data: {
                status: client_1.PaymentStatus.failed,
            },
        });
    }
    async getPaymentsByContract(contract_id) {
        return this.prisma.payments.findMany({
            where: { contract_id },
            orderBy: { payment_date: "asc" },
        });
    }
    async findAll() {
        return this.prisma.payments.findMany({
            include: { contract: true },
            orderBy: { payment_date: "desc" },
        });
    }
    async getByBuyerIdAndStatus(buyerId, status) {
        const payments = await this.prisma.payments.findMany({
            where: {
                contract: {
                    buyer_id: buyerId,
                },
                ...(status ? { status } : {}),
            },
            include: {
                contract: true,
            },
        });
        if (!payments.length) {
            throw new common_1.NotFoundException(`No payments found for buyer with id ${buyerId}${status ? ` and status "${status}"` : ""}`);
        }
        return payments;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map