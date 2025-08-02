import { Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { FriendshipModule } from './friendship/friendship.module';
import { EmployeeModule } from './employee/employee.module';
import { ConfigModule } from '@nestjs/config';
import { RabbitMQService } from './rabbitmq/rabbitmq.service';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    UsersModule,
    FriendshipModule,
    EmployeeModule],
  controllers: [AppController],
  providers: [AppService, RabbitMQService], // Agregar RabbitMQService aquí
})
export class AppModule implements OnModuleInit {
  constructor(private rabbitMQService: RabbitMQService) {}

  async onModuleInit() {
    await this.rabbitMQService.connect();
  }
}
