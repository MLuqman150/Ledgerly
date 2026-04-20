import { Injectable, BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { FilterTransactionDto } from './dto/filter-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: CreateTransactionDto) {
    // Verify account ownership
    const account = await this.prisma.account.findFirst({
      where: { id: data.accountId, userId },
    });
    if (!account) throw new UnauthorizedException('Account not found');

    // Run transaction safely
    return this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          userId,
          accountId: data.accountId,
          categoryId: data.categoryId,
          amount: data.amount,
          type: data.type,
          description: data.description,
          date: data.date ? new Date(data.date) : new Date(),
        },
      });

      // Update account balance based on type
      const balanceChange = (data.type === 'EXPENSE' || data.type === 'PAYABLE') 
        ? -data.amount 
        : data.amount;

      await tx.account.update({
        where: { id: data.accountId },
        data: { balance: { increment: balanceChange } }
      });

      return transaction;
    });
  }

  async findAll(userId: string, query: FilterTransactionDto, page: number = 1, limit: number = 20) {
    const where: any = { userId };
    
    if (query.accountId) where.accountId = query.accountId;
    if (query.type) where.type = query.type;

    if (query.startDate || query.endDate) {
      where.date = {};
      if (query.startDate) where.date.gte = new Date(query.startDate);
      if (query.endDate) where.date.lte = new Date(query.endDate);
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { date: 'desc' },
        include: { category: true, account: { select: { name: true, type: true } } }
      }),
      this.prisma.transaction.count({ where })
    ]);

    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async remove(userId: string, id: string) {
    const transaction = await this.prisma.transaction.findFirst({ where: { id, userId } });
    if (!transaction) throw new NotFoundException();

    return this.prisma.$transaction(async (tx) => {
      // Reverse balance change
      const balanceChange = (transaction.type === 'EXPENSE' || transaction.type === 'PAYABLE') 
        ? Number(transaction.amount) 
        : -Number(transaction.amount);

      await tx.account.update({
        where: { id: transaction.accountId },
        data: { balance: { increment: balanceChange } }
      });

      return tx.transaction.delete({ where: { id } });
    });
  }
}
