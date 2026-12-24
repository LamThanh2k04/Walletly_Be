import { Test, TestingModule } from '@nestjs/testing';
import { RecurringTransactionsController } from './recurringTransactions.controller';
import { RecurringTransactionsService } from './recurringTransactions.service';

describe('RecurringTransactionsController', () => {
  let controller: RecurringTransactionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecurringTransactionsController],
      providers: [RecurringTransactionsService],
    }).compile();

    controller = module.get<RecurringTransactionsController>(RecurringTransactionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
