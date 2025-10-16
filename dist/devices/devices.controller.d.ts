import { DevicesService } from "./devices.service";
import { UpdateDeviceDto } from "./dto/update-device.dto";
export declare class DevicesController {
    private readonly devicesService;
    constructor(devicesService: DevicesService);
    create(createDeviceDto: any, files?: Express.Multer.File[]): Promise<{
        device_images: {
            url: string;
            id: number;
            created_at: Date | null;
            is_primary: boolean | null;
            device_id: number;
        }[];
        details: {
            description: string | null;
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            color: string | null;
            year: number | null;
            cpu: string | null;
            ram: string | null;
            storage: string | null;
            display_size: string | null;
            battery_health: string | null;
        } | null;
    } & {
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
    }>;
    findAll(): Promise<({
        device_images: {
            url: string;
            id: number;
            created_at: Date | null;
            is_primary: boolean | null;
            device_id: number;
        }[];
        details: {
            description: string | null;
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            color: string | null;
            year: number | null;
            cpu: string | null;
            ram: string | null;
            storage: string | null;
            display_size: string | null;
            battery_health: string | null;
        } | null;
    } & {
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
    })[]>;
    findOne(id: number): Promise<{
        device_images: {
            url: string;
            id: number;
            created_at: Date | null;
            is_primary: boolean | null;
            device_id: number;
        }[];
        details: {
            description: string | null;
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            color: string | null;
            year: number | null;
            cpu: string | null;
            ram: string | null;
            storage: string | null;
            display_size: string | null;
            battery_health: string | null;
        } | null;
    } & {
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
    }>;
    update(id: number, updateDeviceDto: UpdateDeviceDto, files?: Express.Multer.File[]): Promise<{
        device_images: {
            url: string;
            id: number;
            created_at: Date | null;
            is_primary: boolean | null;
            device_id: number;
        }[];
        details: {
            description: string | null;
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            color: string | null;
            year: number | null;
            cpu: string | null;
            ram: string | null;
            storage: string | null;
            display_size: string | null;
            battery_health: string | null;
        } | null;
    } & {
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
    }>;
    remove(id: number): Promise<{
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
    }>;
}
