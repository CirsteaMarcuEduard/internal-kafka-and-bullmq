import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka } from 'kafkajs';
import type { DataMessage } from './types/data-message.types';

@Injectable()
export class KafkaProcessor implements OnModuleInit {
  private readonly kafka = new Kafka({
    clientId: 'email-api',
    brokers: ['localhost:9092'],
  });

  private readonly producer = this.kafka.producer();

  async onModuleInit() {
    await this.producer.connect();
  }

  async publish(topic: string, messages: DataMessage) {
    try {
      const result = await this.producer.send({
        topic,
        messages: [
          {
            value: JSON.stringify(messages),
          },
        ],
      });

      console.log('Kafka result:', result);
    } catch (err) {
      console.error('Error publishing message to Kafka:', err);
    }
  }
}
