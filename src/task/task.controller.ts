   import { Controller, Get, Post, Body, Patch, Param, Delete, Put, NotFoundException } from '@nestjs/common';
   import { TaskService } from './task.service';
   import { Prisma } from '@prisma/client';
   import { UpdateTaskDto } from './dto/update-task.dto';
   import { CreateTaskDto } from './dto/create-task.dto';
   import { DatabaseService } from '../database/database.service';
   import { Task } from './entities/task.entity';

   @Controller('task')
   export class TaskController {
   constructor(private readonly taskService: TaskService) {}
   
   @Post()
   create(@Body() CreateTaskDto: CreateTaskDto): Promise<Task> {
         return this.taskService.create(CreateTaskDto)
   }

   @Get()
   findAll(): Promise<Task[]> {
         return this.taskService.findAll()
   }

   @Get(':id')
   async findOne(@Param('id') id: string): Promise<Task> {

      const task = await this.taskService.findOne(+id);

      if(!task){
         throw new NotFoundException(`Task with ID ${id} not found.`)
      }
         return task;
   }

   @Patch(':id')
   patch(@Param('id') id: string,  @Body() UpdateTaskDto: UpdateTaskDto): Promise<Task> {
      return this.taskService.update(+id, UpdateTaskDto)
   }

   @Put(':id')
   put(@Param('id') id: string, @Body() UpdateTaskDto: UpdateTaskDto): Promise<Task> {
      return this.taskService.update(+id, UpdateTaskDto)
   }

   @Delete(':id')
   delete(@Param('id') id: string): Promise<void> {
      return this.taskService.remove(+id)
   }

   }
