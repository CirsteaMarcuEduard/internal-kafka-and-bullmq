import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import type { EmailDto } from './dto/email';

@Injectable()
export class EmailService {
  constructor(
    @InjectQueue('emailQueue')
    private readonly emailQueue: Queue,
  ) {}

  async sendEmail(email: EmailDto) {
    try {
      if (!email) {
        throw new Error('Email data is required');
      }

      const { to, subject, name, body } = email;

      if (!to || !subject || !name || !body) {
        throw new Error('Missing required fields');
      }

      await this.emailQueue.add('sendEmail', email, {
        removeOnComplete: false,
      });

      console.log('Email added to queue:', email);

      return email;
    } catch (err) {
      console.error('Error sending email:', err);
      throw new Error('Failed to send email');
    }
  }
}
