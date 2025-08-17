import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
ClientsModule.register([
  {
    name: 'ORDER_SERVICE',
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: 'order-service',
        brokers: [process.env.KAFKA_BROKER || 'kafka:9092'],
      },
      consumer: {
        groupId: 'order-consumer',
      },
    },
  },
])

],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
