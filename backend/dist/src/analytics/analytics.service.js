"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const date_fns_1 = require("date-fns");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSpendingByCategory(userId) {
        const start = (0, date_fns_1.startOfMonth)(new Date());
        const end = (0, date_fns_1.endOfMonth)(new Date());
        const result = await this.prisma.transaction.groupBy({
            by: ['categoryId'],
            where: {
                userId,
                type: 'EXPENSE',
                date: { gte: start, lte: end },
            },
            _sum: { amount: true },
        });
        const categories = await this.prisma.category.findMany({
            where: { id: { in: result.map(r => r.categoryId).filter(Boolean) } }
        });
        return result.map(res => {
            const cat = categories.find(c => c.id === res.categoryId);
            return {
                name: cat ? cat.name : 'Uncategorized',
                value: Number(res._sum.amount),
            };
        });
    }
    async getMonthlyTrends(userId) {
        const monthsToFetch = 6;
        const now = new Date();
        const results = [];
        for (let i = monthsToFetch - 1; i >= 0; i--) {
            const date = (0, date_fns_1.subMonths)(now, i);
            const start = (0, date_fns_1.startOfMonth)(date);
            const end = (0, date_fns_1.endOfMonth)(date);
            const income = await this.prisma.transaction.aggregate({
                where: { userId, type: 'INCOME', date: { gte: start, lte: end } },
                _sum: { amount: true }
            });
            const expense = await this.prisma.transaction.aggregate({
                where: { userId, type: 'EXPENSE', date: { gte: start, lte: end } },
                _sum: { amount: true }
            });
            results.push({
                month: (0, date_fns_1.format)(date, 'MMM'),
                income: Number(income._sum.amount) || 0,
                expense: Number(expense._sum.amount) || 0,
            });
        }
        return results;
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map