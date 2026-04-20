import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(req: any, createCategoryDto: CreateCategoryDto): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
    findAll(req: any): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }[]>;
    update(req: any, id: string, updateCategoryDto: any): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
    remove(req: any, id: string): Promise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.TransactionType;
        createdAt: Date;
        updatedAt: Date;
        userId: string | null;
    }>;
}
