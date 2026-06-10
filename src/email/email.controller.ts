import { Body, Controller, Post } from '@nestjs/common';
import type { EmailDto } from './dto/email';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post()
  sendEmail(@Body() email: EmailDto) {
    return this.emailService.sendEmail(email);
  }
}
