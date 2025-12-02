import { Controller, Get, Param, Post, Body, Patch, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { get } from 'http';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ValidationPipe } from '@nestjs/common';

@Controller('users') 
export class UsersController {

   constructor(private readonly usersService: UsersService) {}
    /*
    GET /users 
    GET /users/:id
    POST /users
    PATCH / users/:id
    DELETE / users/:id
*/


//  @Get() //Get
//  findAll(){
//     return []
//  }

 @Get() //GET /user or /user?role=value
 findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN')
 {
   return this.usersService.findAll(role)
 }

/* @Get('interns') //Get /users/interns
 findAllInterns(){
    return []
 } */

 @Get(':id') //    GET /users/:id
 findOne(@Param('id', ParseIntPipe) id: number)
 {
    return this.usersService.findOne(id)
 }

 @Post()
 create(@Body(ValidationPipe)  CreateUserDto: CreateUserDto) {
    return this.usersService.create(CreateUserDto)
 }

 @Patch(':id')
 update(@Param('id', ParseIntPipe) id: number, @Body(ValidationPipe) UpdateUserDto: UpdateUserDto)
 {
    return this.usersService.update(id, UpdateUserDto)
 }

 @Delete(':id')
 delete(@Param('id', ParseIntPipe) id: number)
 {
    return this.usersService.delete(id)
 }

}
