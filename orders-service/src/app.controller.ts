import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka } from '@nestjs/microservices';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService,@Inject('ORDER_SERVICE') private readonly kafkaClient: ClientKafka, ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('orders')
  createOrder(@Body() createOrderDto) {
    const orderId = Math.floor(Math.random()*1000)
    this.kafkaClient.emit('create-order', {...createOrderDto,orderId});
      return { message: 'Order created event sent' };
  }
}
