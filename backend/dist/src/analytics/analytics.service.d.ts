import { PrismaService } from '../prisma/prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getSpendingByCategory(userId: string): Promise<{
        name: string;
        value: number;
    }[]>;
    getMonthlyTrends(userId: string): Promise<{
        month: string;
        income: number;
        expense: number;
    }[]>;
}
