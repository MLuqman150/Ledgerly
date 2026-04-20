import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { TransactionType } from '@prisma/client';

export class FilterTransactionDto {
  @IsString()
  @IsOptional()
  startDate?: string;

  @IsString()
  @IsOptional()
  endDate?: string;

  @IsUUID()
  @IsOptional()
  accountId?: string;

  @IsEnum(TransactionType)
  @IsOptional()
  type?: TransactionType;
}
