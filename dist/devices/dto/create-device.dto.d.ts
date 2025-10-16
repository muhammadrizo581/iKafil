import { DeviceType, SaleType, DeviceStatus } from "@prisma/client";
export declare class CreateDeviceDetailsDto {
    color?: string;
    year?: number;
    cpu?: string;
    ram?: string;
    storage?: string;
    display_size?: string;
    battery_health?: string;
    description?: string;
}
export declare class CreateDeviceDto {
    name: string;
    type: DeviceType;
    sale_type: SaleType;
    status?: DeviceStatus;
    seller_id?: number;
    region_id?: number;
    base_price: any;
    is_active?: boolean;
    details?: CreateDeviceDetailsDto;
}
