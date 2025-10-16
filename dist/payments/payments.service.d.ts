import { PrismaService } from "../prisma/prisma.service";
import { CreatePaymentDto } from "./dto/create-payment.dto";
import { PaymentStatus } from "@prisma/client";
export declare class PaymentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreatePaymentDto): Promise<{
        message: string;
        payment: {
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            status: import("@prisma/client").$Enums.PaymentStatus;
            contract_id: number;
            amount: import("@prisma/client/runtime/library").Decimal;
            payment_date: Date | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
        };
    }>;
    confirmPayment(paymentId: number): Promise<{
        message: string;
    }>;
    rejectPayment(paymentId: number, reason?: string): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        status: import("@prisma/client").$Enums.PaymentStatus;
        contract_id: number;
        amount: import("@prisma/client/runtime/library").Decimal;
        payment_date: Date | null;
        method: import("@prisma/client").$Enums.PaymentMethod;
    }>;
    getPaymentsByContract(contract_id: number): Promise<{
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        status: import("@prisma/client").$Enums.PaymentStatus;
        contract_id: number;
        amount: import("@prisma/client/runtime/library").Decimal;
        payment_date: Date | null;
        method: import("@prisma/client").$Enums.PaymentMethod;
    }[]>;
    findAll(): Promise<({
        contract: {
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            status: import("@prisma/client").$Enums.ContractStatus;
            device_id: number;
            buyer_id: number;
            admin_id: number | null;
            plan_id: number | null;
            trade_in_id: number | null;
            total_price: import("@prisma/client/runtime/library").Decimal;
            monthly_payment: import("@prisma/client/runtime/library").Decimal;
            remaining_balance: import("@prisma/client/runtime/library").Decimal;
            duration_months: number;
            start_date: Date | null;
            end_date: Date | null;
            is_trade_in: boolean | null;
            initial_payment: import("@prisma/client/runtime/library").Decimal;
            contract_number: string | null;
        };
    } & {
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        status: import("@prisma/client").$Enums.PaymentStatus;
        contract_id: number;
        amount: import("@prisma/client/runtime/library").Decimal;
        payment_date: Date | null;
        method: import("@prisma/client").$Enums.PaymentMethod;
    })[]>;
    getByBuyerIdAndStatus(buyerId: number, status?: PaymentStatus): Promise<({
        contract: {
            id: number;
            created_at: Date | null;
            updated_at: Date | null;
            status: import("@prisma/client").$Enums.ContractStatus;
            device_id: number;
            buyer_id: number;
            admin_id: number | null;
            plan_id: number | null;
            trade_in_id: number | null;
            total_price: import("@prisma/client/runtime/library").Decimal;
            monthly_payment: import("@prisma/client/runtime/library").Decimal;
            remaining_balance: import("@prisma/client/runtime/library").Decimal;
            duration_months: number;
            start_date: Date | null;
            end_date: Date | null;
            is_trade_in: boolean | null;
            initial_payment: import("@prisma/client/runtime/library").Decimal;
            contract_number: string | null;
        };
    } & {
        id: number;
        created_at: Date | null;
        updated_at: Date | null;
        status: import("@prisma/client").$Enums.PaymentStatus;
        contract_id: number;
        amount: import("@prisma/client/runtime/library").Decimal;
        payment_date: Date | null;
        method: import("@prisma/client").$Enums.PaymentMethod;
    })[]>;
}
