import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka } from 'kafkajs';
import { DataMessage } from './types/data-message.types';

@Injectable()
export class KafkaConsumer implements OnModuleInit {
  constructor() {}

  private readonly kafka = new Kafka({
    clientId: 'email-consumer',
    brokers: ['localhost:9092'],
  });

  private readonly consumer = this.kafka.consumer({
    groupId: 'email-group',
  });

  async onModuleInit() {
    await this.consumer.connect();
    await this.consumer.subscribe({
      topic: 'emails',
      fromBeginning: true,
    });

    console.log('KafkaConsumer connected and subscribed to topic:emails');

    await this.consumer.run({
      eachMessage: ({ topic, partition, message }) => {
        if (message?.value) {
          const value = message.value.toString();
          const emailData = JSON.parse(value) as DataMessage;
          console.log('Email data:', emailData);
        }
        console.log(
          `Received message from topic:${topic} partition:${partition}`,
        );
        return Promise.resolve();
      },
    });
  }
}
