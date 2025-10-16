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
exports.DeviceImagesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const device_images_service_1 = require("./device-images.service");
const create_device_image_dto_1 = require("./dto/create-device-image.dto");
const update_device_image_dto_1 = require("./dto/update-device-image.dto");
let DeviceImagesController = class DeviceImagesController {
    deviceImagesService;
    constructor(deviceImagesService) {
        this.deviceImagesService = deviceImagesService;
    }
    create(createDeviceImageDto) {
        return this.deviceImagesService.create(createDeviceImageDto);
    }
    findAll() {
        return this.deviceImagesService.findAll();
    }
    findOne(id) {
        return this.deviceImagesService.findOne(+id);
    }
    update(id, updateDeviceImageDto) {
        return this.deviceImagesService.update(+id, updateDeviceImageDto);
    }
    remove(id) {
        return this.deviceImagesService.remove(+id);
    }
};
exports.DeviceImagesController = DeviceImagesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Add a new device image" }),
    (0, swagger_1.ApiResponse)({ status: 201, description: "Image successfully created" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid input data" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_device_image_dto_1.CreateDeviceImageDto]),
    __metadata("design:returntype", void 0)
], DeviceImagesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all device images" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "List of device images returned" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DeviceImagesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a device image by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Image found" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Image not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeviceImagesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update device image information by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Image updated successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Image not found" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_device_image_dto_1.UpdateDeviceImageDto]),
    __metadata("design:returntype", void 0)
], DeviceImagesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete a device image by ID" }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Image deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Image not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeviceImagesController.prototype, "remove", null);
exports.DeviceImagesController = DeviceImagesController = __decorate([
    (0, swagger_1.ApiTags)("Device Images"),
    (0, common_1.Controller)("device-images"),
    __metadata("design:paramtypes", [device_images_service_1.DeviceImagesService])
], DeviceImagesController);
//# sourceMappingURL=device-images.controller.js.map