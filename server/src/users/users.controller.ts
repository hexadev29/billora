import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './users.service';
@Controller('/api/v1/users')
export class UserController {
  constructor(private userService: UserService) {}
  @Post()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async createUser(@Body() dto: CreateUserDto) {
    return this.userService.createUser(dto);
  }

  @Get()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async getUsers() {
    return this.userService.getUsers();
  }
}
