import { InstallmentPlansService } from "./installment-plans.service";
import { CreateInstallmentPlanDto } from "./dto/create-installment-plan.dto";
import { UpdateInstallmentPlanDto } from "./dto/update-installment-plan.dto";
export declare class InstallmentPlansController {
    private readonly installmentPlansService;
    constructor(installmentPlansService: InstallmentPlansService);
    create(createInstallmentPlanDto: CreateInstallmentPlanDto): Promise<{
        id: number;
        created_at: Date | null;
        months: number;
        percent: import("@prisma/client/runtime/library").Decimal | null;
        first_payment_percent: import("@prisma/client/runtime/library").Decimal | null;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        contracts: {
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
        }[];
    } & {
        id: number;
        created_at: Date | null;
        months: number;
        percent: import("@prisma/client/runtime/library").Decimal | null;
        first_payment_percent: import("@prisma/client/runtime/library").Decimal | null;
    })[]>;
    findOne(id: string): Promise<{
        contracts: {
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
        }[];
    } & {
        id: number;
        created_at: Date | null;
        months: number;
        percent: import("@prisma/client/runtime/library").Decimal | null;
        first_payment_percent: import("@prisma/client/runtime/library").Decimal | null;
    }>;
    update(id: string, updateInstallmentDto: UpdateInstallmentPlanDto): Promise<{
        id: number;
        created_at: Date | null;
        months: number;
        percent: import("@prisma/client/runtime/library").Decimal | null;
        first_payment_percent: import("@prisma/client/runtime/library").Decimal | null;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
