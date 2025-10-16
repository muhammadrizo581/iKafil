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
exports.ContractsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const devices_service_1 = require("../devices/devices.service");
const installment_plans_service_1 = require("../installment-plans/installment-plans.service");
let ContractsService = class ContractsService {
    prisma;
    deviceService;
    planService;
    constructor(prisma, deviceService, planService) {
        this.prisma = prisma;
        this.deviceService = deviceService;
        this.planService = planService;
    }
    async validateEntity(model, id, entityName) {
        const record = await this.prisma[model].findUnique({ where: { id } });
        if (!record) {
            throw new common_1.BadRequestException(`${entityName} with ID ${id} not found`);
        }
        return record;
    }
    async create(dto) {
        const { buyer_id, device_id, admin_id, plan_id, trade_in_id } = dto;
        await this.validateEntity("users", buyer_id, "Buyer");
        await this.validateEntity("devices", device_id, "Device");
        if (admin_id)
            await this.validateEntity("users", admin_id, "Admin");
        if (plan_id)
            await this.validateEntity("installment_plans", plan_id, "Plan");
        if (trade_in_id)
            await this.validateEntity("trade_in_requests", trade_in_id, "Trade-in");
        const device = await this.deviceService.findOne(device_id);
        const plan = await this.planService.findOne(plan_id);
        if (!device || !plan) {
            throw new common_1.BadRequestException("Device yoki Plan topilmadi");
        }
        const base_price = Number(device.base_price);
        const months = Number(plan.months);
        const percent = Number(plan.percent);
        const total_price = base_price * (1 + percent / 100);
        const initial_payment = total_price / (months + 1);
        const monthly_payment = total_price / months;
        const remaining_balance = total_price - initial_payment;
        return this.prisma.$transaction(async (tx) => {
            const contract = await tx.contracts.create({
                data: {
                    buyer_id,
                    device_id,
                    admin_id,
                    plan_id,
                    trade_in_id,
                    total_price,
                    monthly_payment,
                    duration_months: months,
                    remaining_balance,
                    initial_payment,
                    status: dto.status ?? "active",
                    start_date: dto.start_date ?? new Date(),
                    end_date: dto.end_date ??
                        new Date(new Date(dto.start_date ?? new Date()).setMonth(new Date(dto.start_date ?? new Date()).getMonth() + months)),
                    is_trade_in: dto.is_trade_in ?? false,
                },
            });
            const startDate = new Date(dto.start_date ?? new Date());
            const schedules = [];
            for (let i = 0; i < months; i++) {
                const dueDate = new Date(startDate);
                dueDate.setMonth(dueDate.getMonth() + (i + 1));
                schedules.push({
                    contract_id: contract.id,
                    due_date: dueDate,
                    amount_due: monthly_payment,
                    status: client_1.PaymentStatus.pending,
                });
            }
            await tx.payment_schedule.createMany({ data: schedules });
            const paymentsData = [
                {
                    contract_id: contract.id,
                    amount: initial_payment,
                    method: client_1.PaymentMethod.cash,
                    status: client_1.PaymentStatus.paid,
                    payment_date: new Date(),
                },
                ...schedules.map((s) => ({
                    contract_id: contract.id,
                    amount: monthly_payment,
                    method: client_1.PaymentMethod.cash,
                    status: client_1.PaymentStatus.pending,
                    payment_date: s.due_date,
                })),
            ];
            await tx.payments.createMany({ data: paymentsData });
            return {
                message: "✅ Contract created successfully with initial payment",
                contract_id: contract.id,
                total_price,
                initial_payment,
                monthly_payment,
                months,
                percent,
            };
        });
    }
    async findAll() {
        return this.prisma.contracts.findMany({
            include: {
                buyer: true,
                device: true,
                admin: true,
                plan: true,
                trade_in: true,
                payment_schedule: true,
                payments: true,
            },
            orderBy: { created_at: "desc" },
        });
    }
    async findOne(id) {
        const contract = await this.prisma.contracts.findUnique({
            where: { id },
            include: {
                buyer: true,
                device: true,
                admin: true,
                plan: true,
                trade_in: true,
                payment_schedule: true,
                payments: true,
            },
        });
        if (!contract) {
            throw new common_1.NotFoundException(`Contract with ID ${id} not found`);
        }
        return contract;
    }
    async update(id, dto) {
        const existing = await this.prisma.contracts.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException(`Contract with ID ${id} not found`);
        }
        return this.prisma.contracts.update({
            where: { id },
            data: {
                ...dto,
                updated_at: new Date(),
            },
            include: {
                buyer: true,
                device: true,
                admin: true,
                plan: true,
                trade_in: true,
                payment_schedule: true,
                payments: true,
            },
        });
    }
    async remove(id) {
        const existing = await this.prisma.contracts.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException(`Contract with ID ${id} not found`);
        }
        await this.prisma.contracts.delete({ where: { id } });
        return { message: `Contract with ID ${id} deleted successfully` };
    }
};
exports.ContractsService = ContractsService;
exports.ContractsService = ContractsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        devices_service_1.DevicesService,
        installment_plans_service_1.InstallmentPlansService])
], ContractsService);
//# sourceMappingURL=contracts.service.js.map