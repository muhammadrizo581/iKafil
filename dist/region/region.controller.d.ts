import { RegionService } from "./region.service";
import { CreateRegionDto } from "./dto/create-region.dto";
import { UpdateRegionDto } from "./dto/update-region.dto";
export declare class RegionController {
    private readonly regionService;
    constructor(regionService: RegionService);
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
