import { PrismaService } from "../prisma/prisma.service";
import { devices } from "@prisma/client";
import { Telegraf } from "telegraf";
type DeviceStatusKey = "published" | "pending" | "rejected" | "sold";
export declare class BotService {
    private readonly prisma;
    readonly telegraf: Telegraf;
    constructor(prisma: PrismaService, telegraf: Telegraf);
    forwardMessage(chatId: string, fromChatId: string, messageId: number): Promise<void>;
    sendMessage(chatId: string, message: string, options?: any): Promise<void>;
    getBuyerContracts(buyerId: number, take?: number, skip?: number): Promise<{
        id: number;
        contractNumber: string | null;
        device: {
            id: number;
            name: string;
        } | null;
        totalPrice: string;
        monthlyPayment: string;
        durationMonths: number;
        remainingBalance: string;
        status: import("@prisma/client").$Enums.ContractStatus;
        createdAt: Date | null;
        recentPayments: {
            id: number;
            amount: string;
            date: Date | null;
            status: import("@prisma/client").$Enums.PaymentStatus;
        }[];
    }[]>;
    getBuyerPayments(buyerId: number, take?: number, skip?: number): Promise<{
        id: number;
        contractId: number;
        contractNumber: string | null;
        amount: string;
        date: Date | null;
        method: import("@prisma/client").$Enums.PaymentMethod;
        status: import("@prisma/client").$Enums.PaymentStatus;
    }[]>;
    getContractPaymentSchedule(contractId: number): Promise<{
        contractId: number;
        schedule: {
            id: number;
            dueDate: Date;
            amountDue: string;
            paidAmount: string | null;
            status: import("@prisma/client").$Enums.PaymentStatus;
        }[];
    }>;
    getSellerDevices(sellerId: number, status?: DeviceStatusKey, take?: number, skip?: number): Promise<{
        id: number;
        name: string;
        type: import("@prisma/client").$Enums.DeviceType;
        saleType: import("@prisma/client").$Enums.SaleType;
        status: import("@prisma/client").$Enums.DeviceStatus;
        price: string;
        isActive: boolean | null;
        region: {
            id: any;
            name: any;
        } | null;
        details: {
            color: any;
            year: any;
            ram: any;
            storage: any;
            cpu: any;
            displaySize: any;
            batteryHealth: any;
            description: any;
        } | null;
        images: {
            id: any;
            url: any;
            isPrimary: any;
        }[];
        createdAt: Date | null;
        updatedAt: Date | null;
    }[]>;
    getSellerDeviceCounts(sellerId: number): Promise<{
        published: number;
        pending: number;
        rejected: number;
        sold: number;
    }>;
    getDeviceDetails(deviceId: number): Promise<{
        id: number;
        name: string;
        type: import("@prisma/client").$Enums.DeviceType;
        saleType: import("@prisma/client").$Enums.SaleType;
        status: import("@prisma/client").$Enums.DeviceStatus;
        price: string;
        isActive: boolean | null;
        region: {
            id: any;
            name: any;
        } | null;
        details: {
            color: any;
            year: any;
            ram: any;
            storage: any;
            cpu: any;
            displaySize: any;
            batteryHealth: any;
            description: any;
        } | null;
        images: {
            id: any;
            url: any;
            isPrimary: any;
        }[];
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
    changeDeviceStatus(deviceId: number, status: devices["status"], reason?: string): Promise<{
        id: number;
        name: string;
        type: import("@prisma/client").$Enums.DeviceType;
        saleType: import("@prisma/client").$Enums.SaleType;
        status: import("@prisma/client").$Enums.DeviceStatus;
        price: string;
        isActive: boolean | null;
        region: {
            id: any;
            name: any;
        } | null;
        details: {
            color: any;
            year: any;
            ram: any;
            storage: any;
            cpu: any;
            displaySize: any;
            batteryHealth: any;
            description: any;
        } | null;
        images: {
            id: any;
            url: any;
            isPrimary: any;
        }[];
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
    getContractSummary(contractId: number): Promise<{
        id: number;
        contractNumber: string | null;
        device: {
            id: number;
            name: string;
        } | null;
        totalPrice: string;
        monthlyPayment: string;
        durationMonths: number;
        remainingBalance: string;
        status: import("@prisma/client").$Enums.ContractStatus;
        recentPayments: {
            id: number;
            amount: string;
            date: Date | null;
            status: import("@prisma/client").$Enums.PaymentStatus;
        }[];
        buyer: {
            id: number;
            fullName: string;
        } | null;
    }>;
    private mapDeviceStatusKey;
    private formatDeviceForBot;
}
export {};
