import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: string[] = [];

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();

      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        const errorResponse = exceptionResponse as {
          message?: string | string[];
        };

        if (Array.isArray(errorResponse.message)) {
          message = 'Validation failed';
          errors = errorResponse.message;
        } else if (errorResponse.message) {
          message = errorResponse.message;
        }
      }
    }

    response.status(statusCode).json({
      success: false,
      statusCode,
      message,
      ...(errors.length > 0 && { errors }),
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}