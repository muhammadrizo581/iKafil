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
exports.TradeInController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const trade_in_service_1 = require("./trade-in.service");
const create_trade_in_dto_1 = require("./dto/create-trade-in.dto");
const update_trade_in_dto_1 = require("./dto/update-trade-in.dto");
const getCurrentUserid_1 = require("../common/decorators/getCurrentUserid");
const accessToken_guard_1 = require("../common/guards/accessToken.guard");
let TradeInController = class TradeInController {
    tradeInService;
    constructor(tradeInService) {
        this.tradeInService = tradeInService;
    }
    create(createTradeInDto, seller_id) {
        return this.tradeInService.create({ ...createTradeInDto, seller_id });
    }
    findAll() {
        return this.tradeInService.findAll();
    }
    findOne(id) {
        return this.tradeInService.findOne(+id);
    }
    update(id, updateTradeInDto) {
        return this.tradeInService.update(+id, updateTradeInDto);
    }
    remove(id) {
        return this.tradeInService.remove(+id);
    }
    approve(id, approved) {
        return this.tradeInService.approve(+id, approved);
    }
};
exports.TradeInController = TradeInController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(accessToken_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: "Yangi trade-in so‘rovi yaratish" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Trade-in muvaffaqiyatli yaratildi.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Seller yoki qurilma topilmadi." }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, getCurrentUserid_1.GetCurrentUser)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_trade_in_dto_1.CreateTradeInDto, Number]),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Barcha trade-in so‘rovlarini olish" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Bitta trade-in so‘rovini ID orqali olish" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Trade-in so‘rovini yangilash" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_trade_in_dto_1.UpdateTradeInDto]),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Trade-in so‘rovini o‘chirish" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(":id/approve"),
    (0, swagger_1.ApiOperation)({ summary: "Trade-in so‘rovini tasdiqlash yoki rad etish" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Trade-in so‘rovi holati yangilandi (approved yoki rad etildi).",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Trade-in topilmadi." }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)("approved")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", void 0)
], TradeInController.prototype, "approve", null);
exports.TradeInController = TradeInController = __decorate([
    (0, swagger_1.ApiTags)("Trade-In Requests"),
    (0, common_1.Controller)("trade-in"),
    __metadata("design:paramtypes", [trade_in_service_1.TradeInService])
], TradeInController);
//# sourceMappingURL=trade-in.controller.js.map