import { Inject, Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskRepository } from './entities/task.repository';

@Injectable()
export class TaskService {
  constructor(@Inject(TaskRepository) private taskRepository: TaskRepository) {}

  create(createTaskDto: CreateTaskDto) {
    return this.taskRepository.createTask(createTaskDto);
  }

  findAll() {
    return this.taskRepository.listAll();
  }

  findOne(id: string) {
    return this.taskRepository.findOne(id);
  }

  update(id: string, updateTaskDto: UpdateTaskDto) {
    return this.taskRepository.updateTask(id, updateTaskDto);
  }

  remove(id: string) {
    return this.taskRepository.deleteTask(id);
  }
}