/**
 * Forgot password request DTO.
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class ForgotPasswordDto {
  @ApiProperty({ example: 'owner@printflow.com' })
  @IsEmail()
  email: string;
}
