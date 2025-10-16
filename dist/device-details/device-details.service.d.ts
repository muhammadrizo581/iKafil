import { PrismaService } from "../prisma/prisma.service";
import { CreateDeviceDetailDto } from "./dto/create-device-detail.dto";
import { UpdateDeviceDetailDto } from "./dto/update-device-detail.dto";
export declare class DeviceDetailsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createDeviceDetailDto: CreateDeviceDetailDto): Promise<{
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
    }>;
    findAll(): Promise<{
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
    }[]>;
    findOne(id: number): Promise<{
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
    } | null>;
    update(id: number, updateDeviceDetailDto: UpdateDeviceDetailDto): Promise<{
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
    }>;
    remove(id: number): Promise<{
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
    }>;
}
