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
exports.BotService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const nestjs_telegraf_1 = require("nestjs-telegraf");
const telegraf_1 = require("telegraf");
let BotService = class BotService {
    prisma;
    telegraf;
    constructor(prisma, telegraf) {
        this.prisma = prisma;
        this.telegraf = telegraf;
    }
    async forwardMessage(chatId, fromChatId, messageId) {
        await this.telegraf.telegram.forwardMessage(chatId, fromChatId, messageId);
    }
    async sendMessage(chatId, message, options) {
        await this.telegraf.telegram.sendMessage(chatId, message, options);
    }
    async getBuyerContracts(buyerId, take = 10, skip = 0) {
        if (!buyerId)
            throw new common_1.BadRequestException("buyerId is required");
        const contracts = await this.prisma.contracts.findMany({
            where: { buyer_id: buyerId },
            include: {
                device: {
                    select: { id: true, name: true, base_price: true, status: true },
                },
                payments: {
                    orderBy: { payment_date: "desc" },
                    take: 5,
                },
            },
            orderBy: { created_at: "desc" },
            take,
            skip,
        });
        return contracts.map((c) => ({
            id: c.id,
            contractNumber: c.contract_number,
            device: c.device ? { id: c.device.id, name: c.device.name } : null,
            totalPrice: c.total_price.toString(),
            monthlyPayment: c.monthly_payment.toString(),
            durationMonths: c.duration_months,
            remainingBalance: c.remaining_balance.toString(),
            status: c.status,
            createdAt: c.created_at,
            recentPayments: c.payments.map((p) => ({
                id: p.id,
                amount: p.amount.toString(),
                date: p.payment_date,
                status: p.status,
            })),
        }));
    }
    async getBuyerPayments(buyerId, take = 20, skip = 0) {
        if (!buyerId)
            throw new common_1.BadRequestException("buyerId is required");
        const paymentsList = await this.prisma.payments.findMany({
            where: {
                contract: {
                    buyer_id: buyerId,
                },
            },
            include: {
                contract: {
                    select: { id: true, contract_number: true, device_id: true },
                },
            },
            orderBy: { payment_date: "desc" },
            take,
            skip,
        });
        return paymentsList.map((p) => ({
            id: p.id,
            contractId: p.contract_id,
            contractNumber: p.contract?.contract_number ?? null,
            amount: p.amount.toString(),
            date: p.payment_date,
            method: p.method,
            status: p.status,
        }));
    }
    async getContractPaymentSchedule(contractId) {
        if (!contractId)
            throw new common_1.BadRequestException("contractId is required");
        const schedule = await this.prisma.payment_schedule.findMany({
            where: { contract_id: contractId },
            orderBy: { due_date: "asc" },
        });
        if (!schedule || schedule.length === 0)
            return { contractId, schedule: [] };
        return {
            contractId,
            schedule: schedule.map((s) => ({
                id: s.id,
                dueDate: s.due_date,
                amountDue: s.amount_due.toString(),
                paidAmount: s.paid_amount ? s.paid_amount.toString() : null,
                status: s.status,
            })),
        };
    }
    async getSellerDevices(sellerId, status, take = 20, skip = 0) {
        if (!sellerId)
            throw new common_1.BadRequestException("sellerId is required");
        const prismaStatus = this.mapDeviceStatusKey(status);
        const whereClause = {
            seller_id: sellerId,
            ...(prismaStatus ? { status: prismaStatus } : {}),
        };
        const items = await this.prisma.devices.findMany({
            where: whereClause,
            include: {
                details: true,
                device_images: true,
                region: true,
            },
            orderBy: { created_at: "desc" },
            take,
            skip,
        });
        return items.map((d) => this.formatDeviceForBot(d));
    }
    async getSellerDeviceCounts(sellerId) {
        if (!sellerId)
            throw new common_1.BadRequestException("sellerId is required");
        const statuses = [
            "pending_approval",
            "approved",
            "rejected",
            "sold",
        ];
        const counts = await Promise.all(statuses.map(async (st) => {
            const cnt = await this.prisma.devices.count({
                where: { seller_id: sellerId, status: st },
            });
            return { status: st, count: cnt };
        }));
        return {
            published: counts.find((c) => c.status === "approved")?.count ?? 0,
            pending: counts.find((c) => c.status === "pending_approval")?.count ?? 0,
            rejected: counts.find((c) => c.status === "rejected")?.count ?? 0,
            sold: counts.find((c) => c.status === "sold")?.count ?? 0,
        };
    }
    async getDeviceDetails(deviceId) {
        if (!deviceId)
            throw new common_1.BadRequestException("deviceId is required");
        const device = await this.prisma.devices.findUnique({
            where: { id: deviceId },
            include: {
                details: true,
                device_images: true,
                seller: { select: { id: true, username: true, email: true } },
                region: true,
            },
        });
        if (!device)
            throw new common_1.NotFoundException("Device not found");
        return this.formatDeviceForBot(device);
    }
    async changeDeviceStatus(deviceId, status, reason) {
        if (!deviceId)
            throw new common_1.BadRequestException("deviceId is required");
        const device = await this.prisma.devices.findUnique({
            where: { id: deviceId },
        });
        if (!device)
            throw new common_1.NotFoundException("Device not found");
        const updated = await this.prisma.devices.update({
            where: { id: deviceId },
            data: { status, updated_at: new Date() },
        });
        try {
            if (device.seller_id) {
                await this.prisma.notifications.create({
                    data: {
                        user_id: device.seller_id,
                        title: `Your device status changed`,
                        message: `Device "${device.name}" status is now ${status}` +
                            (reason ? `: ${reason}` : ""),
                    },
                });
            }
        }
        catch { }
        return this.formatDeviceForBot(updated);
    }
    async getContractSummary(contractId) {
        if (!contractId)
            throw new common_1.BadRequestException("contractId is required");
        const contract = await this.prisma.contracts.findUnique({
            where: { id: contractId },
            include: {
                device: { select: { id: true, name: true } },
                payments: { orderBy: { payment_date: "desc" }, take: 5 },
                buyer: { select: { id: true, full_name: true, email: true } },
            },
        });
        if (!contract)
            throw new common_1.NotFoundException("Contract not found");
        return {
            id: contract.id,
            contractNumber: contract.contract_number,
            device: contract.device
                ? { id: contract.device.id, name: contract.device.name }
                : null,
            totalPrice: contract.total_price.toString(),
            monthlyPayment: contract.monthly_payment.toString(),
            durationMonths: contract.duration_months,
            remainingBalance: contract.remaining_balance.toString(),
            status: contract.status,
            recentPayments: contract.payments.map((p) => ({
                id: p.id,
                amount: p.amount.toString(),
                date: p.payment_date,
                status: p.status,
            })),
            buyer: contract.buyer
                ? { id: contract.buyer.id, fullName: contract.buyer.full_name }
                : null,
        };
    }
    mapDeviceStatusKey(key) {
        if (!key)
            return undefined;
        switch (key) {
            case "published":
                return "approved";
            case "pending":
                return "pending_approval";
            case "rejected":
                return "rejected";
            case "sold":
                return "sold";
            default:
                return undefined;
        }
    }
    formatDeviceForBot(d) {
        return {
            id: d.id,
            name: d.name,
            type: d.type,
            saleType: d.sale_type,
            status: d.status,
            price: d.base_price.toString(),
            isActive: d.is_active,
            region: d.region ? { id: d.region.id, name: d.region.name } : null,
            details: d.details
                ? {
                    color: d.details.color,
                    year: d.details.year,
                    ram: d.details.ram,
                    storage: d.details.storage,
                    cpu: d.details.cpu,
                    displaySize: d.details.display_size,
                    batteryHealth: d.details.battery_health,
                    description: d.details.description,
                }
                : null,
            images: (d.device_images || []).map((img) => ({
                id: img.id,
                url: img.url,
                isPrimary: img.is_primary,
            })),
            createdAt: d.created_at,
            updatedAt: d.updated_at,
        };
    }
};
exports.BotService = BotService;
exports.BotService = BotService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_telegraf_1.InjectBot)()),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        telegraf_1.Telegraf])
], BotService);
//# sourceMappingURL=bot.service.js.map