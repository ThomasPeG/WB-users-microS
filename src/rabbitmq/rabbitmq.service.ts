import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as amqp from 'amqplib';
import { CreateNotificationDto } from 'src/dto/create-notification.dto';
import { NotificationType } from 'src/types/notification.types';

@Injectable()
export class RabbitMQService implements OnModuleInit {
  private readonly logger = new Logger(RabbitMQService.name);
  private connection: any;
  private channel: any;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    await this.connect();
  }

  async connect(): Promise<void> {
    try {
      const rabbitmqUrl = this.configService.get<string>('RABBITMQ_URL', 'amqp://guest:guest@localhost:5672');
      this.connection = await amqp.connect(rabbitmqUrl);
      this.channel = await this.connection.createChannel();
      
      // Cola para notificaciones
      await this.channel.assertQueue('new_conversation', { durable: true });
      await this.channel.assertQueue('notifications', { durable: true });
      
      this.logger.log('Conectado a RabbitMQ');
    } catch (error) {
      this.logger.error('Error conectando a RabbitMQ:', error);
      throw error;
    }
  }

  // Método para enviar notificaciones
  async sendNotification(notificationData: CreateNotificationDto): Promise<boolean> {
    try {
      if (!this.channel) {
        this.logger.error('Canal de RabbitMQ no disponible');
        return false;
      }

      const message = {
        pattern: 'create_notification',
        data: notificationData,
        timestamp: new Date().toISOString()
      };

      const sent = this.channel.sendToQueue(
        'new_conversation',
        Buffer.from(JSON.stringify(message)),
        { persistent: true }
      );

      if (sent) {
        this.logger.log(`Notificación enviada para usuario: ${notificationData.userId}`);
        return true;
      } else {
        this.logger.error('Error enviando notificación a la cola');
        return false;
      }
    } catch (error) {
      this.logger.error('Error enviando notificación:', error);
      return false;
    }
  }

  // Método específico para notificaciones de mensajes
  async sendMessageNotification({
    userId, conversationId, initiatorId, initiatorName, initiatorProfilePhoto}: 
    {userId: string, conversationId: string, initiatorId: string, initiatorName: string, initiatorProfilePhoto: string}) {

    const notificationData: CreateNotificationDto = {
      userId,
      type: NotificationType.CONVERSATION_STARTED,
      message: `${initiatorName} inició una conversación contigo`,
      metadata: { initiator:{id: initiatorId, name: initiatorName, profilePhoto: initiatorProfilePhoto} },
      read: false,
      relatedId: conversationId
    };
  
    return await this.sendNotification(notificationData);
  }
 
  async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
    } catch (error) {
      this.logger.error('Error desconectando de RabbitMQ:', error);
    }
  }
}