import { PaymentMethod, PaymentStatus } from "@prisma/client";
export declare class CreatePaymentDto {
    amount: string;
    payment_date: string;
    method: PaymentMethod;
    status: PaymentStatus;
    contract_id: number;
}
