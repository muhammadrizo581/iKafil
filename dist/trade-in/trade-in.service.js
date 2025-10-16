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
exports.TradeInService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TradeInService = class TradeInService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const [seller, oldDevice, newDevice] = await Promise.all([
            this.prisma.users.findUnique({ where: { id: dto.seller_id } }),
            this.prisma.devices.findUnique({ where: { id: dto.old_device_id } }),
            this.prisma.devices.findUnique({ where: { id: dto.new_device_id } }),
        ]);
        if (!seller)
            throw new common_1.NotFoundException("Seller not found");
        if (!oldDevice)
            throw new common_1.NotFoundException("Old device not found");
        if (!newDevice)
            throw new common_1.NotFoundException("New device not found");
        return this.prisma.trade_in_requests.create({
            data: {
                seller_id: dto.seller_id,
                old_device_id: dto.old_device_id,
                new_device_id: dto.new_device_id,
                estimated_value: dto.estimated_value,
                approved: dto.approved ?? false,
                difference_amount: dto.difference_amount ?? null,
            },
            include: {
                seller: true,
                old_device: true,
                new_device: true,
            },
        });
    }
    async findAll() {
        return this.prisma.trade_in_requests.findMany({
            include: {
                seller: true,
                old_device: true,
                new_device: true,
            },
        });
    }
    async findOne(id) {
        const tradeIn = await this.prisma.trade_in_requests.findUnique({
            where: { id },
            include: {
                seller: true,
                old_device: true,
                new_device: true,
            },
        });
        if (!tradeIn)
            throw new common_1.NotFoundException("Trade-in request not found");
        return tradeIn;
    }
    async update(id, dto) {
        const tradeIn = await this.prisma.trade_in_requests.findUnique({
            where: { id },
        });
        if (!tradeIn)
            throw new common_1.NotFoundException("Trade-in request not found");
        return this.prisma.trade_in_requests.update({
            where: { id },
            data: dto,
            include: {
                seller: true,
                old_device: true,
                new_device: true,
            },
        });
    }
    async remove(id) {
        const tradeIn = await this.prisma.trade_in_requests.findUnique({
            where: { id },
        });
        if (!tradeIn)
            throw new common_1.NotFoundException("Trade-in request not found");
        return this.prisma.trade_in_requests.delete({ where: { id } });
    }
    async approve(id, approved) {
        const tradeIn = await this.prisma.trade_in_requests.findUnique({
            where: { id },
        });
        if (!tradeIn)
            throw new common_1.NotFoundException("Trade-in request not found");
        return this.prisma.trade_in_requests.update({
            where: { id },
            data: { approved },
            include: {
                seller: true,
                old_device: true,
                new_device: true,
            },
        });
    }
};
exports.TradeInService = TradeInService;
exports.TradeInService = TradeInService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TradeInService);
//# sourceMappingURL=trade-in.service.js.map