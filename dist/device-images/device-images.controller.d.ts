import { DeviceImagesService } from "./device-images.service";
import { CreateDeviceImageDto } from "./dto/create-device-image.dto";
import { UpdateDeviceImageDto } from "./dto/update-device-image.dto";
export declare class DeviceImagesController {
    private readonly deviceImagesService;
    constructor(deviceImagesService: DeviceImagesService);
    create(createDeviceImageDto: CreateDeviceImageDto): Promise<{
        url: string;
        id: number;
        created_at: Date | null;
        is_primary: boolean | null;
        device_id: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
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
        url: string;
        id: number;
        created_at: Date | null;
        is_primary: boolean | null;
        device_id: number;
    })[]>;
    findOne(id: string): Promise<{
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
        url: string;
        id: number;
        created_at: Date | null;
        is_primary: boolean | null;
        device_id: number;
    }>;
    update(id: string, updateDeviceImageDto: UpdateDeviceImageDto): Promise<{
        url: string;
        id: number;
        created_at: Date | null;
        is_primary: boolean | null;
        device_id: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
