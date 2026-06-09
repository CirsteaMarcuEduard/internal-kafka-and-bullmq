import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailController } from './email.controller';
import { BullModule } from '@nestjs/bullmq';
import { EmailProcessor } from './email.processor';
import { BullBoardModule } from '@bull-board/nestjs';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { KafkaService } from './kafka.service';
import { EmailConsumer } from './email.consumer';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'emailQueue',
    }),
    BullBoardModule.forFeature({
      name: 'emailQueue',
      adapter: BullMQAdapter,
    }),
  ],
  controllers: [EmailController],
  providers: [EmailService, EmailProcessor, KafkaService, EmailConsumer],
})
export class EmailModule {}
