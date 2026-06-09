import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka } from 'kafkajs';

@Injectable()
export class KafkaService implements OnModuleInit {
  private kafka: any = new Kafka({
    clientId: 'email-api',
    brokers: ['localhost:9092'],
  });

  private producer: any = this.kafka.producer();

  async onModuleInit() {
    await this.producer.connect();
  }

  async publish(topic: string, messages: any) {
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
