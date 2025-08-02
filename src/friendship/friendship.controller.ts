import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Request } from '@nestjs/common';
import { FriendshipService } from './friendship.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateFriendshipDto } from 'src/dto/friendship/create-friendship.dto';
import { UpdateFriendshipDto } from 'src/dto/friendship/update-friendship.dto';

@Controller('friendships')
export class FriendshipController {
  constructor(private readonly friendshipService: FriendshipService
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  sendFriendRequest(@Request() req, @Body() createFriendshipDto: CreateFriendshipDto) {
    console.log(createFriendshipDto);
    return this.friendshipService.sendFriendRequest(req.user.userId, createFriendshipDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  respondToFriendRequest(
    @Request() req,
    @Param('id') id: string,
    @Body() updateFriendshipDto: UpdateFriendshipDto,
  ) {
    return this.friendshipService.respondToFriendRequest(req.user.userId, id, updateFriendshipDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getFriendships(@Param('id') id: string) {
    console.log('getFriendships', id);
    return this.friendshipService.getFriendships(id);
  }

  @Get('pending/received')
  @UseGuards(JwtAuthGuard)
  getPendingFriendRequestsReceived(@Request() req) {
    console.log('getPendingFriendRequestsReceived', req.user.userId);
    return this.friendshipService.getPendingFriendRequestsReceived(req.user.userId);
  }

  @Get('pending/sent')
  @UseGuards(JwtAuthGuard)
  getPendingFriendRequestsSent(@Request() req) {
    return this.friendshipService.getPendingFriendRequestsSent(req.user.userId);
  }

  @Get('status/:userId')
  @UseGuards(JwtAuthGuard)
  checkFriendshipStatus(@Request() req, @Param('userId') userId: string) {
    console.log("checking friendship status", req.user.userId, userId)
    return this.friendshipService.checkFriendshipStatus(req.user.userId, userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  deleteFriendship(@Request() req, @Param('id') id: string) {
    return this.friendshipService.deleteFriendship(req.user.userId, id);
  }

  @Get('check/:userId')
  @UseGuards(JwtAuthGuard)
  async checkFriendship(@Request() req, @Param('userId') userId: string) {
    const response = await this.friendshipService.checkFriendship(req.user.userId, userId);
    return response;
  }
}