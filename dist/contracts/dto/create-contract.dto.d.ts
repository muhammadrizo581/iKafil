import { ContractStatus } from "@prisma/client";
export declare class CreateContractDto {
    buyer_id: number;
    device_id: number;
    admin_id?: number;
    plan_id?: number;
    trade_in_id?: number;
    total_price: number;
    monthly_payment: number;
    remaining_balance: number;
    duration_months: number;
    status?: ContractStatus;
    start_date?: Date;
    end_date?: Date;
    is_trade_in?: boolean;
}
