import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getSpendingByCategory(req: any): Promise<{
        name: string;
        value: number;
    }[]>;
    getMonthlyTrends(req: any): Promise<{
        month: string;
        income: number;
        expense: number;
    }[]>;
}
