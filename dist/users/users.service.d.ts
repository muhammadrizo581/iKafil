import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createUser(dto: CreateUserDto, activationLink?: string): Promise<any>;
    findByEmailOrPhone(value: string): Promise<{
        username: string;
        full_name: string;
        email: string;
        phone: string | null;
        password: string;
        role: import("@prisma/client").$Enums.UserRole;
        region_id: number | null;
        id: number;
        token: string | null;
        is_active: boolean | null;
        activation_link: string | null;
        otp_code: string | null;
        otp_expire: Date | null;
        telegramId: bigint | null;
        resetLink: string | null;
        created_at: Date;
        updated_at: Date;
    } | null>;
    updateToken(userId: number, token: string | null): Promise<{
        id: number;
    }>;
    findById(id: number): Promise<any>;
    findAll(): Promise<{
        username: string;
        full_name: string;
        email: string;
        phone: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        region_id: number | null;
        id: number;
        is_active: boolean | null;
        created_at: Date;
    }[]>;
    update(id: number, dto: UpdateUserDto): Promise<{
        username: string;
        full_name: string;
        email: string;
        phone: string | null;
        password: string;
        role: import("@prisma/client").$Enums.UserRole;
        region_id: number | null;
        id: number;
        token: string | null;
        is_active: boolean | null;
        activation_link: string | null;
        otp_code: string | null;
        otp_expire: Date | null;
        telegramId: bigint | null;
        resetLink: string | null;
        created_at: Date;
        updated_at: Date;
    }>;
    remove(id: number): Promise<{
        username: string;
        full_name: string;
        email: string;
        phone: string | null;
        password: string;
        role: import("@prisma/client").$Enums.UserRole;
        region_id: number | null;
        id: number;
        token: string | null;
        is_active: boolean | null;
        activation_link: string | null;
        otp_code: string | null;
        otp_expire: Date | null;
        telegramId: bigint | null;
        resetLink: string | null;
        created_at: Date;
        updated_at: Date;
    }>;
    bulkRemove(ids: number[]): Promise<{
        deletedCount: number;
    }>;
    private _excludePassword;
}
