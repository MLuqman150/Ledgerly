import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
export declare class AccountsController {
    private readonly accountsService;
    constructor(accountsService: AccountsService);
    create(req: any, createAccountDto: CreateAccountDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    findAll(req: any): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }[]>;
    findOne(req: any, id: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    update(req: any, id: string, updateAccountDto: UpdateAccountDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    remove(req: any, id: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
}
