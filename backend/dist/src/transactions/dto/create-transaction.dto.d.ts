import { TransactionType } from '@prisma/client';
export declare class CreateTransactionDto {
    accountId: string;
    categoryId?: string;
    amount: number;
    type: TransactionType;
    description?: string;
    date?: string;
}
