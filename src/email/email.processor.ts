import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { KafkaService } from './kafka.service';

@Processor('emailQueue')
export class EmailProcessor extends WorkerHost {
  constructor(private readonly kafkaService: KafkaService) {
    super();
  }
  async process(job: Job<any>): Promise<any> {
    try {
      switch (job.name) {
        case 'sendEmail':
          await this.kafkaService.publish('emails', job.data);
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
