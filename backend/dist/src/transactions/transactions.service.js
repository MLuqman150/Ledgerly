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
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TransactionsService = class TransactionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, data) {
        const account = await this.prisma.account.findFirst({
            where: { id: data.accountId, userId },
        });
        if (!account)
            throw new common_1.UnauthorizedException('Account not found');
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
    async findAll(userId, query, page = 1, limit = 20) {
        const where = { userId };
        if (query.accountId)
            where.accountId = query.accountId;
        if (query.type)
            where.type = query.type;
        if (query.startDate || query.endDate) {
            where.date = {};
            if (query.startDate)
                where.date.gte = new Date(query.startDate);
            if (query.endDate)
                where.date.lte = new Date(query.endDate);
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
    async remove(userId, id) {
        const transaction = await this.prisma.transaction.findFirst({ where: { id, userId } });
        if (!transaction)
            throw new common_1.NotFoundException();
        return this.prisma.$transaction(async (tx) => {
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
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map