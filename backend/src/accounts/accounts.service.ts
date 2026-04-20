import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@Injectable()
export class AccountsService {
  constructor(private prisma: PrismaService) { }

  async create(userId: string, createAccountDto: CreateAccountDto) {
    const { initialBalance, ...accountData } = createAccountDto;

    return this.prisma.account.create({
      data: {
        ...accountData,
        balance: initialBalance || 0.0,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.account.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const account = await this.prisma.account.findUnique({
      where: { id },
    });
    if (!account) throw new NotFoundException('Account not found');
    if (account.userId !== userId) throw new UnauthorizedException();
    return account;
  }

  async update(userId: string, id: string, updateAccountDto: UpdateAccountDto) {
    await this.findOne(userId, id); // Ensure existence and ownership
    return this.prisma.account.update({
      where: { id },
      data: updateAccountDto,
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id); // Ensure existence and ownership
    return this.prisma.account.delete({
      where: { id },
    });
  }
}
