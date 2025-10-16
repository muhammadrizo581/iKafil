import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    getNotifications(is_read?: string, limit?: string, skip?: string): Promise<{
        title: string;
        id: number;
        created_at: Date | null;
        message: string;
        user_id: number | null;
        is_read: boolean;
    }[]>;
    markAsRead(id: number): Promise<{
        title: string;
        id: number;
        created_at: Date | null;
        message: string;
        user_id: number | null;
        is_read: boolean;
    }>;
}
