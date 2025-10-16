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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const uuid_1 = require("uuid");
const path_1 = require("path");
const fs_1 = require("fs");
const client_1 = require("@prisma/client");
const sharp_1 = __importDefault(require("sharp"));
let DevicesService = class DevicesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async compressAndSaveImage(file, outputPath) {
        try {
            await (0, sharp_1.default)(file.buffer)
                .resize(1200, 1200, { fit: "inside" })
                .jpeg({ quality: 75 })
                .toFile(outputPath);
        }
        catch (err) {
            console.error("Image compression failed:", err);
            throw new common_1.BadRequestException("Failed to compress image");
        }
    }
    async create(createDeviceDto, files) {
        const { details, ...deviceData } = createDeviceDto;
        const imageData = [];
        if (files?.length) {
            const uploadPath = (0, path_1.join)(process.cwd(), "uploads", "devices");
            if (!(0, fs_1.existsSync)(uploadPath))
                (0, fs_1.mkdirSync)(uploadPath, { recursive: true });
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const ext = file.originalname.includes(".")
                    ? file.originalname.substring(file.originalname.lastIndexOf("."))
                    : ".jpg";
                const fileName = `${(0, uuid_1.v4)()}${ext}`;
                const filePath = (0, path_1.join)(uploadPath, fileName);
                if (file.buffer) {
                    await this.compressAndSaveImage(file, filePath);
                }
                imageData.push({
                    url: `/uploads/devices/${fileName}`,
                    is_primary: i === 0,
                });
            }
        }
        if ((deviceData.sale_type === client_1.SaleType.seller_sold ||
            deviceData.sale_type === client_1.SaleType.trade_in) &&
            !deviceData.seller_id) {
            throw new common_1.BadRequestException("seller_id is required for trade_in or seller_sold devices");
        }
        const data = {
            ...deviceData,
            details: details
                ? {
                    create: details,
                }
                : undefined,
            device_images: imageData.length
                ? {
                    create: imageData,
                }
                : undefined,
        };
        return this.prisma.devices.create({
            data: data,
            include: {
                details: true,
                device_images: true,
            },
        });
    }
    async findAll() {
        return this.prisma.devices.findMany({
            include: {
                details: true,
                device_images: true,
            },
            orderBy: { created_at: "desc" },
        });
    }
    async findOne(id) {
        const device = await this.prisma.devices.findUnique({
            where: { id },
            include: {
                details: true,
                device_images: true,
            },
        });
        if (!device)
            throw new common_1.NotFoundException("Device not found");
        return device;
    }
    async update(id, updateDeviceDto, files) {
        const { details, ...deviceData } = updateDeviceDto;
        const existing = await this.prisma.devices.findUnique({
            where: { id },
            include: { details: true, device_images: true },
        });
        if (!existing)
            throw new common_1.NotFoundException("Device not found");
        const imageData = [];
        if (files?.length) {
            const uploadPath = (0, path_1.join)(process.cwd(), "uploads", "devices");
            if (!(0, fs_1.existsSync)(uploadPath))
                (0, fs_1.mkdirSync)(uploadPath, { recursive: true });
            for (const img of existing.device_images) {
                const fileName = img.url.split("/").pop();
                if (fileName) {
                    const filePath = (0, path_1.join)(uploadPath, fileName);
                    if ((0, fs_1.existsSync)(filePath))
                        (0, fs_1.unlinkSync)(filePath);
                }
            }
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const ext = file.originalname.includes(".")
                    ? file.originalname.substring(file.originalname.lastIndexOf("."))
                    : ".jpg";
                const fileName = `${(0, uuid_1.v4)()}${ext}`;
                const filePath = (0, path_1.join)(uploadPath, fileName);
                if (file.buffer) {
                    await this.compressAndSaveImage(file, filePath);
                }
                imageData.push({
                    url: `/uploads/devices/${fileName}`,
                    is_primary: i === 0,
                });
            }
        }
        const updateData = {
            ...deviceData,
            details: details
                ? {
                    upsert: {
                        create: details,
                        update: details,
                    },
                }
                : undefined,
            device_images: imageData.length > 0
                ? {
                    deleteMany: {},
                    create: imageData,
                }
                : undefined,
        };
        return this.prisma.devices.update({
            where: { id },
            data: updateData,
            include: {
                details: true,
                device_images: true,
            },
        });
    }
    async remove(id) {
        const existing = await this.prisma.devices.findUnique({
            where: { id },
            include: { details: true, device_images: true },
        });
        if (!existing)
            throw new common_1.NotFoundException("Device not found");
        if (existing.device_images?.length) {
            for (const img of existing.device_images) {
                try {
                    const fileName = img.url.split("/").pop();
                    if (fileName) {
                        const filePath = (0, path_1.join)(process.cwd(), "uploads", "devices", fileName);
                        if ((0, fs_1.existsSync)(filePath))
                            (0, fs_1.unlinkSync)(filePath);
                    }
                }
                catch { }
            }
            await this.prisma.device_images.deleteMany({ where: { device_id: id } });
        }
        if (existing.details) {
            await this.prisma.device_details.delete({
                where: { id: existing.details.id },
            });
        }
        return this.prisma.devices.delete({ where: { id } });
    }
};
exports.DevicesService = DevicesService;
exports.DevicesService = DevicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DevicesService);
//# sourceMappingURL=devices.service.js.map