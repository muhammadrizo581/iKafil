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
exports.CreateNotificationDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateNotificationDto {
    user_id;
    title;
    message;
    is_read;
    created_at;
}
exports.CreateNotificationDto = CreateNotificationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: "Foydalanuvchi ID si",
    }),
    __metadata("design:type", Number)
], CreateNotificationDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "Yangi foydalanuvchi qo'shildi",
        description: "Xabar sarlavhasi",
    }),
    __metadata("design:type", String)
], CreateNotificationDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: "Sizning foydalanuvchilingiz qo'shildi",
        description: "Xabar matnini",
    }),
    __metadata("design:type", String)
], CreateNotificationDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: false,
        description: "Xabar o'qilgan yoki o'qilmaganini",
    }),
    __metadata("design:type", Boolean)
], CreateNotificationDto.prototype, "is_read", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: new Date(),
        description: "Xabar yaratilgan vaqti",
    }),
    __metadata("design:type", Date)
], CreateNotificationDto.prototype, "created_at", void 0);
//# sourceMappingURL=create-notification.dto.js.map