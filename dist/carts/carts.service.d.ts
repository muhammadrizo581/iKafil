import { PrismaService } from '../prisma/prisma.service';
import { CreateCartDto } from './dto/create-cart.dto';
export declare class CartService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    addToCart(userId: number, dto: CreateCartDto): Promise<{
        message: string;
        data: {
            id: number;
            device_id: number;
            added_at: Date | null;
            user_id: number;
        };
    }>;
    findAll(userId: number): Promise<({
        device: {
            type: import("@prisma/client").$Enums.DeviceType;
            region_id: number | null;
            id: number;
            is_active: boolean | null;
            created_at: Date | null;
            updated_at: Date | null;
            name: string;
            sale_type: import("@prisma/client").$Enums.SaleType;
            status: import("@prisma/client").$Enums.DeviceStatus;
            seller_id: number | null;
            base_price: import("@prisma/client/runtime/library").Decimal;
            details_id: number | null;
        };
    } & {
        id: number;
        device_id: number;
        added_at: Date | null;
        user_id: number;
    })[]>;
    remove(id: number, userId: number): Promise<{
        message: string;
    }>;
    removeAllForUser(userId: number): Promise<{
        message: string;
    }>;
}
