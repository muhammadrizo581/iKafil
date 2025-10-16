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
exports.InstallmentPlansService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let InstallmentPlansService = class InstallmentPlansService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createInstallmentPlanDto) {
        return await this.prisma.installment_plans.create({
            data: createInstallmentPlanDto,
        });
    }
    findAll() {
        return this.prisma.installment_plans.findMany({
            include: { contracts: true },
        });
    }
    async findOne(id) {
        const installment = await this.prisma.installment_plans.findUnique({
            where: { id },
            include: { contracts: true },
        });
        if (!installment) {
            throw new common_1.NotFoundException(`Installment plan ID:${id} not found`);
        }
        return installment;
    }
    async update(id, updateInstallmentPlanDto) {
        const installment = await this.prisma.installment_plans.findUnique({
            where: { id },
        });
        if (!installment) {
            throw new common_1.NotFoundException(`Installment plan ID:${id} not found`);
        }
        return this.prisma.installment_plans.update({
            where: { id },
            data: updateInstallmentPlanDto,
        });
    }
    async remove(id) {
        const installment = await this.prisma.installment_plans.findUnique({
            where: { id },
        });
        if (!installment) {
            throw new common_1.NotFoundException(`Installment plan ID:${id} not found`);
        }
        await this.prisma.installment_plans.delete({ where: { id } });
        return { message: "Installement deleted successfully!" };
    }
};
exports.InstallmentPlansService = InstallmentPlansService;
exports.InstallmentPlansService = InstallmentPlansService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InstallmentPlansService);
//# sourceMappingURL=installment-plans.service.js.map