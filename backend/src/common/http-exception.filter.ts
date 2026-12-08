import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';

// Always answers { message: string }, which is what the React app reads.
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();
    let status = 500;
    let message = 'Something went wrong on our side';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body: any = exception.getResponse();
      const m = typeof body === 'string' ? body : body.message;
      message = Array.isArray(m) ? m[0] : m; // class-validator returns an array
    } else if (exception?.code === 11000) {
      status = 409;
      message = exception.keyPattern?.email
        ? 'This email is already registered'
        : 'That slot was just taken. Pick another time.';
    } else if (exception?.name === 'CastError') {
      status = 400;
      message = 'Invalid id';
    } else {
      console.error(exception);
    }
    res.status(status).json({ message });
  }
}
