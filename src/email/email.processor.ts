import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { KafkaProcessor } from './kafka/kafka.processor';
import { DataMessage } from './kafka/types/data-message.types';

@Processor('emailQueue')
export class EmailProcessor extends WorkerHost {
  constructor(private readonly kafkaProcessor: KafkaProcessor) {
    super();
  }
  async process(job: Job<DataMessage>): Promise<void> {
    try {
      switch (job.name) {
        case 'sendEmail':
          await this.kafkaProcessor.publish('emails', job.data);
          console.log('Sending email...');
          console.log(job.data);

          break;
        default:
          console.warn(`No processor defined for job name: ${job.name}`);
      }
    } catch (error) {
      console.error('Error processing email job:', error);
      throw error;
    }
  }
}
