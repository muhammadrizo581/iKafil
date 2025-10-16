import { UserRole } from "@prisma/client";
export declare class CreateUserDto {
    username: string;
    full_name: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
    role?: UserRole;
    region_id?: number;
}
