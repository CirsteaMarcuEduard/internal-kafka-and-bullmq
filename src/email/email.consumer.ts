import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka } from 'kafkajs';

@Injectable()
export class EmailConsumer implements OnModuleInit {
  constructor() {}

  private kafka = new Kafka({
    clientId: 'email-consumer',
    brokers: ['localhost:9092'],
  });

  private consumer = this.kafka.consumer({
    groupId: 'email-group',
  });

  async onModuleInit() {
    await this.consumer.connect();
    await this.consumer.subscribe({
      topic: 'emails',
      fromBeginning: true,
    });

    console.log('EmailConsumer connected and subscribed to topic:emails');

    await this.consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        if (message?.value) {
          const emailData = JSON.parse(message?.value?.toString());
          console.log('Email data:', emailData);
        }
        console.log(
          `Received message from topic:${topic} partition:${partition}`,
        );
      },
    });
  }
}
