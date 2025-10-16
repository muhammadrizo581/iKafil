"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = __importStar(require("bcrypt"));
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createUser(dto, activationLink) {
        if (dto.password !== dto.confirmPassword) {
            throw new common_1.BadRequestException("Passwords do not match");
        }
        const existingUser = await this.prisma.users.findFirst({
            where: { OR: [{ email: dto.email }, { username: dto.username }] },
        });
        if (existingUser) {
            throw new common_1.BadRequestException("User with this email or username already exists");
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.users.create({
            data: {
                username: dto.username,
                email: dto.email,
                full_name: dto.full_name,
                phone: dto.phone || null,
                password: hashedPassword,
                role: dto.role || "buyer",
                activation_link: activationLink,
                region_id: dto.region_id || null,
            },
        });
        return this._excludePassword(user);
    }
    async findByEmailOrPhone(value) {
        const user = await this.prisma.users.findFirst({
            where: {
                OR: [{ email: value }, { phone: value }],
            },
        });
        return user;
    }
    async updateToken(userId, token) {
        const hashedToken = token ? await bcrypt.hash(token, 10) : null;
        const user = await this.prisma.users.update({
            where: { id: userId },
            data: { token: hashedToken },
        });
        return { id: user.id };
    }
    async findById(id) {
        const user = await this.prisma.users.findUnique({
            where: { id },
            include: {
                region: true,
                devices: true,
            },
        });
        if (!user)
            throw new common_1.NotFoundException("User not found");
        return this._excludePassword(user);
    }
    async findAll() {
        const users = await this.prisma.users.findMany({
            select: {
                id: true,
                username: true,
                full_name: true,
                email: true,
                phone: true,
                role: true,
                is_active: true,
                region_id: true,
                created_at: true,
            },
        });
        return users;
    }
    async update(id, dto) {
        const user = await this.prisma.users.findUnique({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException("User not found");
        const updateData = {
            email: dto.email,
            username: dto.username,
            full_name: dto.full_name,
            phone: dto.phone,
            role: dto.role,
            region_id: dto.region_id,
            is_active: dto.isActive,
        };
        return this.prisma.users.update({
            where: { id },
            data: updateData,
        });
    }
    async remove(id) {
        const user = await this.prisma.users.findUnique({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException("User not found");
        return this.prisma.users.delete({ where: { id } });
    }
    async bulkRemove(ids) {
        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            throw new common_1.BadRequestException("Please provide at least one user ID");
        }
        const existingUsers = await this.prisma.users.findMany({
            where: { id: { in: ids } },
            select: { id: true },
        });
        if (existingUsers.length === 0) {
            throw new common_1.NotFoundException("No users found for provided IDs");
        }
        await this.prisma.users.deleteMany({
            where: { id: { in: ids } },
        });
        return { deletedCount: existingUsers.length };
    }
    _excludePassword(user) {
        const { password, ...rest } = user;
        return rest;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map