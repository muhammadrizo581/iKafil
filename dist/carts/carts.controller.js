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
exports.CartController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const carts_service_1 = require("./carts.service");
const accessToken_guard_1 = require("../common/guards/accessToken.guard");
const create_cart_dto_1 = require("./dto/create-cart.dto");
let CartController = class CartController {
    cartService;
    constructor(cartService) {
        this.cartService = cartService;
    }
    async addToCart(req, dto) {
        const user = req.user;
        if (!user?.id)
            throw new common_1.UnauthorizedException('Avtorizatsiya topilmadi');
        return this.cartService.addToCart(user.id, dto);
    }
    async findAll(req) {
        const user = req.user;
        if (!user?.id) {
            throw new common_1.UnauthorizedException('Avtorizatsiya topilmadi');
        }
        return this.cartService.findAll(user.id);
    }
    async remove(req, id) {
        const user = req.user;
        if (!user?.id) {
            throw new common_1.UnauthorizedException('Avtorizatsiya topilmadi');
        }
        return this.cartService.remove(id, user.id);
    }
    async removeAll(req) {
        const user = req.user;
        if (!user?.id) {
            throw new common_1.UnauthorizedException('Avtorizatsiya topilmadi');
        }
        return this.cartService.removeAllForUser(user.id);
    }
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Foydalanuvchining savatiga qurilma qo‘shish' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Qurilma savatga muvaffaqiyatli qo‘shildi' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_cart_dto_1.CreateCartDto]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "addToCart", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "findAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CartController.prototype, "removeAll", null);
exports.CartController = CartController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(accessToken_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('cart'),
    __metadata("design:paramtypes", [carts_service_1.CartService])
], CartController);
//# sourceMappingURL=carts.controller.js.map