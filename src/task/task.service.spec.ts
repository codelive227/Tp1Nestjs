import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service'; 
import { getRepositoryToken } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity'; 

const mockTaskRepository = { 
  find: jest.fn().mockResolvedValue([]),
  findOneBy: jest.fn().mockResolvedValue(null),
  create: jest.fn(dto => dto),
  save: jest.fn(task => Promise.resolve({ id: 1, ...task })),
  update: jest.fn().mockResolvedValue({ affected: 1 }),
  delete: jest.fn().mockResolvedValue({ affected: 1 }),
};

describe('TaskService', () => { 
  let service: TaskService;
  let repository: Repository<Task>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService, 
        {
        
          provide: getRepositoryToken(Task), 
          useValue: mockTaskRepository, 
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
    repository = module.get<Repository<Task>>(getRepositoryToken(Task));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

});
