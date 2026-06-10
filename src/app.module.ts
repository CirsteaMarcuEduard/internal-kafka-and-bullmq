import { ExpressAdapter } from "@bull-board/express";
import { BullBoardModule } from "@bull-board/nestjs";
import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { EmailModule } from "./email/email.module";

@Module({
	imports: [
		BullModule.forRoot({
			connection: {
				host: "localhost",
				port: 6379,
			},
		}),
		BullModule.registerFlowProducer({
			name: "mainFlow",
		}),
		BullBoardModule.forRoot({
			route: "/queues",
			adapter: ExpressAdapter, // Or FastifyAdapter from `@bull-board/fastify`
		}),
		EmailModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
