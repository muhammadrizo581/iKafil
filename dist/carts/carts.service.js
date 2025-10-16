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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async addToCart(userId, dto) {
        try {
            const { device_id, added_at } = dto;
            const device = await this.prisma.devices.findUnique({
                where: { id: device_id },
            });
            if (!device)
                throw new common_1.NotFoundException('Qurilma topilmadi');
            const existing = await this.prisma.carts.findUnique({
                where: {
                    user_id_device_id: {
                        user_id: userId,
                        device_id,
                    },
                },
            });
            if (existing) {
                return { message: 'Bu qurilma allaqachon savatda mavjud', data: existing };
            }
            const created = await this.prisma.carts.create({
                data: {
                    user_id: userId,
                    device_id,
                    added_at: added_at ?? new Date(),
                },
                include: { device: true },
            });
            return { message: 'Qurilma savatga qo‘shildi', data: created };
        }
        catch (error) {
            if (error instanceof common_1.HttpException)
                throw error;
            throw new common_1.BadRequestException(error.message || 'Savatga qo‘shishda xatolik yuz berdi');
        }
    }
    async findAll(userId) {
        try {
            const carts = await this.prisma.carts.findMany({
                where: { user_id: userId },
                include: { device: true },
                orderBy: { added_at: 'desc' },
            });
            return carts;
        }
        catch (error) {
            if (error instanceof common_1.HttpException)
                throw error;
            throw new common_1.BadRequestException('Cartlarni olishda xatolik yuz berdi');
        }
    }
    async remove(id, userId) {
        try {
            const existing = await this.prisma.carts.findUnique({ where: { id } });
            if (!existing)
                throw new common_1.NotFoundException('Cart topilmadi');
            if (existing.user_id !== userId) {
                throw new common_1.ForbiddenException('Siz faqat o‘z savat yozuvingizni o‘chirishingiz mumkin');
            }
            await this.prisma.carts.delete({ where: { id } });
            return { message: 'Cart muvaffaqiyatli o‘chirildi' };
        }
        catch (error) {
            if (error instanceof common_1.HttpException)
                throw error;
            throw new common_1.BadRequestException('Cartni o‘chirishda xatolik yuz berdi');
        }
    }
    async removeAllForUser(userId) {
        try {
            const deleted = await this.prisma.carts.deleteMany({ where: { user_id: userId } });
            return { message: `Sizning ${deleted.count} ta savat yozuvingiz o‘chirildi` };
        }
        catch (error) {
            if (error instanceof common_1.HttpException)
                throw error;
            throw new common_1.BadRequestException('Cartlarni o‘chirishda xatolik yuz berdi');
        }
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=carts.service.js.map