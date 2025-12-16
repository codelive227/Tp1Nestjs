  import { Injectable, NotFoundException } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository    } from 'typeorm';
  import { Task } from './entities/task.entity';
  import { promises } from 'dns';

  @Injectable()
  export class TaskService {
    constructor(@InjectRepository(Task) private taskRepository: Repository<Task>,) {}


    async create(taskData: Partial<Task>): Promise<Task> {
      const newTask = this.taskRepository.create(taskData)
      return this.taskRepository.save(newTask)
    }

    async findAll(): Promise<Task[]> {
      return this.taskRepository.find()
    }

    async findOne(id: number): Promise<Task | null> {
      return this.taskRepository.findOneBy({ id })
    }

      async update(id: number, taskData: Partial<Task>): Promise<Task> {

        const updateResult = await this.taskRepository.update(id, taskData)

            if(updateResult.affected === 0) {
              throw new NotFoundException(`Task with id ${id} not found and cannot be updated.`)
            }

            const updatedTask = await this.taskRepository.findOneBy({ id })
            if(! updatedTask) {
              throw new NotFoundException(`Task with ID ${id}  not found after update.`)
            }
        return updatedTask
      }

      async remove(id: number): Promise<void> {
        const deleteResult = await this.taskRepository.delete(id)

        if(deleteResult.affected === 0) {
          throw new NotFoundException(`Task with ID ${id} not found and cannot be delete.`)
        }
      }
    
  }
