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
exports.DeviceDetailsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const device_details_service_1 = require("./device-details.service");
const create_device_detail_dto_1 = require("./dto/create-device-detail.dto");
const update_device_detail_dto_1 = require("./dto/update-device-detail.dto");
let DeviceDetailsController = class DeviceDetailsController {
    deviceDetailsService;
    constructor(deviceDetailsService) {
        this.deviceDetailsService = deviceDetailsService;
    }
    create(createDeviceDetailDto) {
        return this.deviceDetailsService.create(createDeviceDetailDto);
    }
    findAll() {
        return this.deviceDetailsService.findAll();
    }
    findOne(id) {
        return this.deviceDetailsService.findOne(+id);
    }
    update(id, updateDeviceDetailDto) {
        return this.deviceDetailsService.update(+id, updateDeviceDetailDto);
    }
    remove(id) {
        return this.deviceDetailsService.remove(+id);
    }
};
exports.DeviceDetailsController = DeviceDetailsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new device detail" }),
    (0, swagger_1.ApiBody)({ type: create_device_detail_dto_1.CreateDeviceDetailDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_device_detail_dto_1.CreateDeviceDetailDto]),
    __metadata("design:returntype", void 0)
], DeviceDetailsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all device details" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DeviceDetailsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a device detail by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeviceDetailsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a device detail by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    (0, swagger_1.ApiBody)({ type: update_device_detail_dto_1.UpdateDeviceDetailDto }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_device_detail_dto_1.UpdateDeviceDetailDto]),
    __metadata("design:returntype", void 0)
], DeviceDetailsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete a device detail by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DeviceDetailsController.prototype, "remove", null);
exports.DeviceDetailsController = DeviceDetailsController = __decorate([
    (0, swagger_1.ApiTags)("Device Details"),
    (0, common_1.Controller)("device-details"),
    __metadata("design:paramtypes", [device_details_service_1.DeviceDetailsService])
], DeviceDetailsController);
//# sourceMappingURL=device-details.controller.js.map