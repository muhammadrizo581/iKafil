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
exports.DevicesController = void 0;
const common_1 = require("@nestjs/common");
const devices_service_1 = require("./devices.service");
const create_device_dto_1 = require("./dto/create-device.dto");
const update_device_dto_1 = require("./dto/update-device.dto");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
let DevicesController = class DevicesController {
    devicesService;
    constructor(devicesService) {
        this.devicesService = devicesService;
    }
    async create(createDeviceDto, files) {
        if (typeof createDeviceDto.details === "string") {
            try {
                createDeviceDto.details = JSON.parse(createDeviceDto.details);
            }
            catch (e) {
                throw new common_1.BadRequestException('Invalid JSON format in "details" field');
            }
        }
        return this.devicesService.create(createDeviceDto, files);
    }
    findAll() {
        return this.devicesService.findAll();
    }
    async findOne(id) {
        return this.devicesService.findOne(id);
    }
    async update(id, updateDeviceDto, files) {
        return this.devicesService.update(id, updateDeviceDto, files);
    }
    async remove(id) {
        return this.devicesService.remove(id);
    }
};
exports.DevicesController = DevicesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)("images")),
    (0, swagger_1.ApiOperation)({ summary: "Create a new device (with optional images)" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        description: "Device data with optional images",
        type: create_device_dto_1.CreateDeviceDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: "Device successfully created." }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Validation error." }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ whitelist: true, transform: true })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Array]),
    __metadata("design:returntype", Promise)
], DevicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all devices" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "List of devices." }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get device by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Device details." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Device not found." }),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DevicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)("images")),
    (0, swagger_1.ApiOperation)({ summary: "Update a device (optionally upload new images)" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        description: "Updated device data (with optional new images)",
        type: update_device_dto_1.UpdateDeviceDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Device successfully updated." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Device not found." }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ whitelist: true, transform: true })),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_device_dto_1.UpdateDeviceDto, Array]),
    __metadata("design:returntype", Promise)
], DevicesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete a device" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Device successfully deleted." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Device not found." }),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DevicesController.prototype, "remove", null);
exports.DevicesController = DevicesController = __decorate([
    (0, swagger_1.ApiTags)("Devices"),
    (0, common_1.Controller)("devices"),
    __metadata("design:paramtypes", [devices_service_1.DevicesService])
], DevicesController);
//# sourceMappingURL=devices.controller.js.map