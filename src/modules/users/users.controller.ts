/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  DefaultValuePipe,
  ParseEnumPipe,
  ParseArrayPipe,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { GeneralScehmaPipe } from 'src/pipes/mycustomepipe.pipe';
import * as userSchemaSchema from 'src/common/schemas/userSchema.schema';
// import * as userSchemaSchema from 'src/common/interfaces/schemas/userSchema.schema';

enum UserRole {
  Admin = 'admin',
  User = 'user',
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('adduser')
  createUser(
    @Body(new GeneralScehmaPipe(userSchemaSchema.UserSchema))
    body: userSchemaSchema.UserType,
  ) {
    return {
      message: 'user Created',
      user: body,
    };
  }

  // @Get(':id')
  // findAll(@Param(new GeneralScehmaPipe()) id: number) {
  //   return this.usersService.findAll();
  // }
  // @Get(':id')
  // findAll(@Param(new GeneralScehmaPipe()) id: number) {
  //   return this.usersService.findAll();
  // }

  // @Get(':id')
  // findOne(
  //   @Param(
  //     'id',
  //     new ParseIntPipe({
  //       exceptionFactory: () => new BadRequestException('Accept only numbers'),
  //     }),
  //   )
  //   id: number,
  // ) {
  //   return this.usersService.findOne(+id);
  // }

  // @Get(':role')
  // findOne(@Param('role', new ParseEnumPipe(UserRole)) role: UserRole) {
  //   return {
  //     role: role,
  //   };
  // }
  // @Get('ids')
  // findOne(
  //   @Query(
  //     'ids',
  //     new ParseArrayPipe({
  //       items: Number,
  //       separator: ',',
  //       exceptionFactory: () =>
  //         new BadRequestException('items should be numbers only '),
  //     }),
  //   )
  //   ids: number[],
  // ) {
  //   return {
  //     ids: ids,
  //   };
  // }

  // @Get('allusers')
  // findall(
  //   @Query(
  //     'page',
  //     new DefaultValuePipe(1),
  //     new ParseIntPipe({ optional: true }),
  //   )
  //   page: number,
  // ) {
  //   return {
  //     response: 'all Users',
  //     page: page,
  //   };
  // }
}
