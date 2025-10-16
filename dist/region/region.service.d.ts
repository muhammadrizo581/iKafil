import { PrismaService } from "../prisma/prisma.service";
import { CreateRegionDto } from "./dto/create-region.dto";
import { UpdateRegionDto } from "./dto/update-region.dto";
export declare class RegionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createRegionDto: CreateRegionDto): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        name: string;
    }>;
    findAll(): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        name: string;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        name: string;
    }>;
    update(id: number, updateRegionDto: UpdateRegionDto): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        name: string;
    }>;
    remove(id: number): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        name: string;
    }>;
}
