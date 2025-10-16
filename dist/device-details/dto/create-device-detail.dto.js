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
exports.CreateDeviceDetailDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateDeviceDetailDto {
    color;
    year;
    cpu;
    ram;
    storage;
    display_size;
    battery_health;
    description;
}
exports.CreateDeviceDetailDto = CreateDeviceDetailDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Silver" }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2023 }),
    __metadata("design:type", Number)
], CreateDeviceDetailDto.prototype, "year", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Intel i7" }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "cpu", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "128GB" }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "ram", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "512GB" }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "storage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '15.6"' }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "display_size", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "85%" }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "battery_health", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "Lightweight and fast", required: false }),
    __metadata("design:type", String)
], CreateDeviceDetailDto.prototype, "description", void 0);
//# sourceMappingURL=create-device-detail.dto.js.map