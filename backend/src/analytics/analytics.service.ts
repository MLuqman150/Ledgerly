import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getSpendingByCategory(userId: string) {
    const start = startOfMonth(new Date());
    const end = endOfMonth(new Date());

    const result = await this.prisma.transaction.groupBy({
      by: ['categoryId'],
      where: {
        userId,
        type: 'EXPENSE',
        date: { gte: start, lte: end },
      },
      _sum: { amount: true },
    });

    // Resolve category names
    const categories = await this.prisma.category.findMany({
      where: { id: { in: result.map(r => r.categoryId).filter(Boolean) as string[] } }
    });

    return result.map(res => {
      const cat = categories.find(c => c.id === res.categoryId);
      return {
        name: cat ? cat.name : 'Uncategorized',
        value: Number(res._sum.amount),
      };
    });
  }

  async getMonthlyTrends(userId: string) {
    const monthsToFetch = 6;
    const now = new Date();
    const results: { month: string; income: number; expense: number }[] = [];

    for (let i = monthsToFetch - 1; i >= 0; i--) {
      const date = subMonths(now, i);
      const start = startOfMonth(date);
      const end = endOfMonth(date);

      const income = await this.prisma.transaction.aggregate({
        where: { userId, type: 'INCOME', date: { gte: start, lte: end } },
        _sum: { amount: true }
      });

      const expense = await this.prisma.transaction.aggregate({
        where: { userId, type: 'EXPENSE', date: { gte: start, lte: end } },
        _sum: { amount: true }
      });

      results.push({
        month: format(date, 'MMM'),
        income: Number(income._sum.amount) || 0,
        expense: Number(expense._sum.amount) || 0,
      });
    }

    return results;
  }
}
