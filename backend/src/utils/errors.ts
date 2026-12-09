export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class BadRequestError extends AppError { constructor(m: string) { super(m, 400); } }
export class UnauthorizedError extends AppError { constructor(m: string) { super(m, 401); } }
export class ForbiddenError extends AppError { constructor(m: string) { super(m, 403); } }
export class NotFoundError extends AppError { constructor(m: string) { super(m, 404); } }
export class ConflictError extends AppError { constructor(m: string) { super(m, 409); } }
