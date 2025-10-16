import { CreateNotificationDto } from './dto/create-notification.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class NotificationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createNotificationDto: CreateNotificationDto): Promise<{
        title: string;
        id: number;
        created_at: Date | null;
        message: string;
        user_id: number | null;
        is_read: boolean;
    }>;
    markAsRead(id: number): Promise<{
        title: string;
        id: number;
        created_at: Date | null;
        message: string;
        user_id: number | null;
        is_read: boolean;
    }>;
    getNotificationsByStatus(is_read?: boolean, pagination?: {
        limit?: number;
        skip?: number;
    }): Promise<{
        title: string;
        id: number;
        created_at: Date | null;
        message: string;
        user_id: number | null;
        is_read: boolean;
    }[]>;
}
