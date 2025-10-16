import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<any>;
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
    findOne(id: string): Promise<any>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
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
    remove(id: string): Promise<{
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
}
