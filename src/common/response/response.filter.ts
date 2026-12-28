import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type {  Response } from 'express';
import type { ErrorResponse } from './response.dto.js';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let errors: unknown;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const body = exceptionResponse as Record<string, unknown>;
        if (Array.isArray(body.message)) {
          message = body.message as string[]; // ValidationPipe er errors
          errors = body.message;
        } else if (typeof body.message === 'string') {
          message = body.message;
        }
      }
    }

    const payload: ErrorResponse = {
      success: false,
      statusCode,
      message,
      ...(errors !== undefined ? { errors } : {})
    };

    response.status(statusCode).json(payload);
  }
}
