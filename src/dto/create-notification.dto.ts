import { IsNotEmpty, IsString, IsUUID, IsOptional, IsEnum, IsBoolean, IsObject } from 'class-validator';
import { NotificationType } from 'src/types/notification.types';


export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsEnum(NotificationType)
  @IsNotEmpty()
  type: NotificationType;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsObject()
  @IsOptional()
  metadata?: any;

  @IsBoolean()
  read: boolean = false;

  @IsString()
  @IsOptional()
  senderId?: string;

  @IsString()
  @IsOptional()
  relatedId?: string;
}