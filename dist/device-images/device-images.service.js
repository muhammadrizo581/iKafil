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
exports.DeviceImagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DeviceImagesService = class DeviceImagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDeviceImageDto) {
        const device = await this.prisma.device_images.findUnique({
            where: { id: createDeviceImageDto.device_id },
        });
        if (!device) {
            throw new common_1.NotFoundException("Device not found");
        }
        return this.prisma.device_images.create({
            data: {
                url: createDeviceImageDto.url,
                device_id: createDeviceImageDto.device_id,
                is_primary: createDeviceImageDto.is_primary,
            },
        });
    }
    findAll() {
        return this.prisma.device_images.findMany({
            include: {
                device: true,
            },
        });
    }
    async findOne(id) {
        const device_image = await this.prisma.device_images.findUnique({
            where: { id },
            include: { device: true },
        });
        if (!device_image) {
            throw new common_1.NotFoundException("Device image not found");
        }
        return device_image;
    }
    async update(id, updateDeviceImageDto) {
        const device_image = await this.prisma.device_images.findUnique({
            where: { id },
            include: { device: true },
        });
        if (!device_image) {
            throw new common_1.NotFoundException("Device image not found");
        }
        return this.prisma.device_images.update({
            where: { id },
            data: updateDeviceImageDto,
        });
    }
    async remove(id) {
        const device_image = await this.prisma.device_images.findUnique({
            where: { id },
        });
        if (!device_image) {
            throw new common_1.NotFoundException("Device image not found!");
        }
        await this.prisma.device_images.delete({ where: { id } });
        return { message: "Device image deleted!" };
    }
};
exports.DeviceImagesService = DeviceImagesService;
exports.DeviceImagesService = DeviceImagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DeviceImagesService);
//# sourceMappingURL=device-images.service.js.map