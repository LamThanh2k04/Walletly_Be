import { Module } from '@nestjs/common';
import { RecurringTransactionsService } from './recurringTransactions.service';
import { RecurringTransactionsController } from './recurringTransactions.controller';

@Module({
  controllers: [RecurringTransactionsController],
  providers: [RecurringTransactionsService],
})
export class RecurringTransactionsModule {}
