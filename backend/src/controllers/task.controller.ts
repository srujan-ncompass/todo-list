import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../decorators/current-user.decorator';
import { CreateTaskDto } from '../dto/task/create-task.dto';
import { User } from '../entities/user.entity';
import { TaskService } from '../services/task.service';

@ApiTags('tasks')
@ApiBearerAuth()
@Controller('tasks')
export class TaskController {
  constructor(private readonly tasks: TaskService) {}

  @Post()
  @ApiOperation({ summary: 'Create a task' })
  create(@CurrentUser() user: User, @Body() dto: CreateTaskDto) {
    return this.tasks.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List your tasks, newest first' })
  findAll(@CurrentUser() user: User) {
    return this.tasks.findAll(user.id);
  }
}
