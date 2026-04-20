import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { FilterTransactionDto } from './dto/filter-transaction.dto';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(req: any, createTransactionDto: CreateTransactionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.TransactionType;
        userId: string;
        amount: import("@prisma/client-runtime-utils").Decimal;
        description: string | null;
        date: Date;
        accountId: string;
        categoryId: string | null;
    }>;
    findAll(req: any, filterDto: FilterTransactionDto, page: string, limit: string): Promise<{
        data: ({
            account: {
                name: string;
                type: import("@prisma/client").$Enums.AccountType;
            };
            category: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                type: import("@prisma/client").$Enums.TransactionType;
                userId: string | null;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            type: import("@prisma/client").$Enums.TransactionType;
            userId: string;
            amount: import("@prisma/client-runtime-utils").Decimal;
            description: string | null;
            date: Date;
            accountId: string;
            categoryId: string | null;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    remove(req: any, id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import("@prisma/client").$Enums.TransactionType;
        userId: string;
        amount: import("@prisma/client-runtime-utils").Decimal;
        description: string | null;
        date: Date;
        accountId: string;
        categoryId: string | null;
    }>;
}
