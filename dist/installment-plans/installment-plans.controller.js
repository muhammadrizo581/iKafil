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
exports.InstallmentPlansController = void 0;
const common_1 = require("@nestjs/common");
const installment_plans_service_1 = require("./installment-plans.service");
const create_installment_plan_dto_1 = require("./dto/create-installment-plan.dto");
const update_installment_plan_dto_1 = require("./dto/update-installment-plan.dto");
const swagger_1 = require("@nestjs/swagger");
let InstallmentPlansController = class InstallmentPlansController {
    installmentPlansService;
    constructor(installmentPlansService) {
        this.installmentPlansService = installmentPlansService;
    }
    create(createInstallmentPlanDto) {
        return this.installmentPlansService.create(createInstallmentPlanDto);
    }
    findAll() {
        return this.installmentPlansService.findAll();
    }
    findOne(id) {
        return this.installmentPlansService.findOne(+id);
    }
    update(id, updateInstallmentDto) {
        return this.installmentPlansService.update(+id, updateInstallmentDto);
    }
    remove(id) {
        return this.installmentPlansService.remove(+id);
    }
};
exports.InstallmentPlansController = InstallmentPlansController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create new installment plan (Only Admin)" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "New installment plan created successfully!",
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: "Something wrong with create installment plan!",
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_installment_plan_dto_1.CreateInstallmentPlanDto]),
    __metadata("design:returntype", void 0)
], InstallmentPlansController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all installment plans (Only Admin)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "All installment plans",
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InstallmentPlansController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get installment plan through ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Installment plan" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Installment plan not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InstallmentPlansController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update installment plan through ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Installment plan updated successfully!",
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: "Something went wrong in update",
    }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_installment_plan_dto_1.UpdateInstallmentPlanDto]),
    __metadata("design:returntype", void 0)
], InstallmentPlansController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete installment plan through ID" }),
    (0, swagger_1.ApiParam)({ name: "id", type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Installment plan deleted successfully",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Installment plan not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InstallmentPlansController.prototype, "remove", null);
exports.InstallmentPlansController = InstallmentPlansController = __decorate([
    (0, swagger_1.ApiTags)("Installment plans"),
    (0, common_1.Controller)("installment-plans"),
    __metadata("design:paramtypes", [installment_plans_service_1.InstallmentPlansService])
], InstallmentPlansController);
//# sourceMappingURL=installment-plans.controller.js.map