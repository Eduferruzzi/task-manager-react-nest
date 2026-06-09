import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

@Injectable()
export class TaskRepository {
  constructor(
    @Inject(PrismaService) private readonly prismaService: PrismaService,
  ) {}

  createTask(createTaskDto: CreateTaskDto) {
    return this.prismaService.task.create({
      data: createTaskDto,
    });
  }

  deleteTask(id: string) {
    return this.prismaService.task.delete({
      where: {
        id,
      },
    });
  }

  updateTask(id: string, updateTaskDto: UpdateTaskDto) {
    return this.prismaService.task.update({
      data: { ...updateTaskDto },
      where: {
        id,
      },
    });
  }

  listAll() {
    return this.prismaService.task.findMany();
  }

  findOne(id: string) {
    return this.prismaService.task.findFirst({
      where: { id },
    });
  }
}