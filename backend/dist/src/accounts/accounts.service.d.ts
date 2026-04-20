import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
export declare class AccountsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createAccountDto: CreateAccountDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    findAll(userId: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    update(userId: string, id: string, updateAccountDto: UpdateAccountDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.AccountType;
        balance: import("@prisma/client-runtime-utils").Decimal;
        currency: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }>;
    remove(userId: string, id: string): Promise<{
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
