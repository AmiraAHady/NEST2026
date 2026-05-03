import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import { Response } from 'express';

interface UserResponse {
  name: string;
  age: number;
}
@Controller('/auth')
export class AuthController {
  @Get('users')
  getUsers(@Res({ passthrough: true }) res: UserResponse) {
    // res.status(200);
    return { name: 'ali', age: 21 };

    // return res.status(200).json({ users: ['ali', 'omar'] });
  }

  // /auth/signup ==>post

  @Post('signup/:id')
  @HttpCode(HttpStatus.OK)
  signUp(
    @Param('id') params: any,
    @Body() body: any,
    @Query() query: any,
    @Headers() headers: any,
  ): string {
    console.log(body);
    console.log(query);
    console.log(headers);
    console.log(params);

    return 'SignUp To My App';
  }
  //   @Post('signup/:id')
  //   signUp(@Req() req: any): string {
  //     // console.log(req);
  //     // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  //     // console.log(req.params);
  //     // console.log(req.query);
  //     // console.log(req);

  //     return 'SignUp To My App';
  //   }

  //   @Post('login')
  //   login(): string {
  //     return 'SignUp To My App';
  //   }
}
