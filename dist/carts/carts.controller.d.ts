import type { Request } from 'express';
import { CartService } from './carts.service';
import { CreateCartDto } from './dto/create-cart.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    addToCart(req: Request, dto: CreateCartDto): Promise<{
        message: string;
        data: {
            id: number;
            device_id: number;
            added_at: Date | null;
            user_id: number;
        };
    }>;
    findAll(req: Request): Promise<({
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
    remove(req: Request, id: number): Promise<{
        message: string;
    }>;
    removeAll(req: Request): Promise<{
        message: string;
    }>;
}
