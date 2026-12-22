import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskDto } from '../dto/task/create-task.dto';
import { Task } from '../entities/task.entity';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private readonly tasks: Repository<Task>,
  ) {}

  create(userId: string, dto: CreateTaskDto) {
    return this.tasks.save(
      this.tasks.create({
        ...dto,
        description: dto.description ?? null,
        deadline: new Date(dto.deadline),
        userId,
      }),
    );
  }

  // Always filtered by owner: users never see each other's tasks.
  findAll(userId: string) {
    return this.tasks.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }
}
