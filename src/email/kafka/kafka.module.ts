import { Module } from "@nestjs/common";
import { KafkaConsumer } from "./kafka.consumer";
import { KafkaProcessor } from "./kafka.processor";

@Module({
	providers: [KafkaProcessor, KafkaConsumer],
	exports: [KafkaProcessor],
})
export class KafkaModule {}
