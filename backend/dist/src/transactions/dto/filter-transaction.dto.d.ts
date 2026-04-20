import { TransactionType } from '@prisma/client';
export declare class FilterTransactionDto {
    startDate?: string;
    endDate?: string;
    accountId?: string;
    type?: TransactionType;
}
