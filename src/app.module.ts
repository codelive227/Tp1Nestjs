import { forwardRef, Module  } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { EmployeesModule } from './employees/employees.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { MyLoggerModule } from './my-logger/my-logger.module';
import { TaskModule } from './task/task.module';

@Module({
 imports: [
  // 1. Gère le chargement des variables d'environnement depuis .env
  ConfigModule.forRoot({
    isGlobal: true, 
  }),

  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    useFactory: (configService: ConfigService) => ({
      type: 'postgres',
      host: configService.get<string>('DATABASE_HOST'),
      port: configService.get<number>('DATABASE_PORT'),
      username: configService.get<string>('DATABASE_USER'),
      password: configService.get<string>('DATABASE_PASSWORD'),
      database: configService.get<string>('DATABASE_NAME'),
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false
    }),
    inject: [ConfigService],
  }),
  
  TaskModule,
  forwardRef(() => UsersModule),
  EmployeesModule,

  // 4. Configuration des modules de sécurité et logging
  ThrottlerModule.forRoot([{
    name: 'short',
    ttl: 1000, 
    limit: 3 
  },{
     name: 'long',
    ttl: 60000, 
    limit: 100 
  }]),
  MyLoggerModule,
],
  controllers: [AppController],
  providers: [
    AppService, 
    // Applique le ThrottlerGuard globalement
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    }
  ], 
})
export class AppModule {}
