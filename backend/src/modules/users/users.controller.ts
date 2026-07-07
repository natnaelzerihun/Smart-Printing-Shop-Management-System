/**
 * Users REST controller.
 */

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from '@/common/dto/pagination.dto';
import { Roles } from '@/common/decorators/roles.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { ApiResponse } from '@/common/interfaces/api-response.interface';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(UserRole.OWNER, UserRole.MANAGER)
  @ApiOperation({ summary: 'List all team members' })
  async findAll(@CurrentUser('companyId') companyId: string, @Query() query: PaginationDto) {
    const result = await this.usersService.findAll(companyId, query);
    return ApiResponse.paginated(result.users, result.total, result.page, result.limit);
  }

  @Get(':id')
  @Roles(UserRole.OWNER, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get user by ID' })
  async findOne(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    const data = await this.usersService.findOne(id, companyId);
    return ApiResponse.ok(data);
  }

  @Post()
  @Roles(UserRole.OWNER, UserRole.MANAGER)
  @ApiOperation({ summary: 'Create a new team member' })
  async create(@CurrentUser('companyId') companyId: string, @Body() dto: CreateUserDto) {
    const data = await this.usersService.create(companyId, dto);
    return ApiResponse.created(data);
  }

  @Patch(':id')
  @Roles(UserRole.OWNER, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update user' })
  async update(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @Body() dto: UpdateUserDto,
  ) {
    const data = await this.usersService.update(id, companyId, dto);
    return ApiResponse.ok(data);
  }

  @Delete(':id')
  @Roles(UserRole.OWNER)
  @ApiOperation({ summary: 'Deactivate user' })
  async remove(@Param('id') id: string, @CurrentUser('companyId') companyId: string) {
    await this.usersService.remove(id, companyId);
    return ApiResponse.ok(null, 'User deactivated');
  }
}
