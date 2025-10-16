import { CreateUserDto } from "./create-user.dto";
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<Omit<CreateUserDto, "password" | "confirmPassword">>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    isActive?: boolean;
}
export {};
