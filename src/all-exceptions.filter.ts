import { Catch, ArgumentsHost, HttpStatus, HttpException } from "@nestjs/common"
import { BaseExceptionFilter } from "@nestjs/core"
import { Request, Response } from "express"
import { MyLoggerService } from "./my-logger/my-logger.service"
import { PrismaClientValidationError } from "@prisma/client/runtime/library"

type MyResponseObj = {
    stautusCode: number,
    timestamp: string,
    path: string,
    reponse: string | object,
}
@Catch()
export class AllExceptionFilter extends BaseExceptionFilter {
    private readonly logger = new MyLoggerService
    (AllExceptionFilter.name)

    catch(exception: unknown, host: ArgumentsHost) {
        
    }
}