import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, createCategoryDto: CreateCategoryDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
    findAll(userId: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }[]>;
    update(userId: string, id: string, data: any): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
    remove(userId: string, id: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
}
