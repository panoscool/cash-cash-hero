export class AppError extends Error {
  type: string;
  status: number;

  constructor(type: string, message: string, status: number = 400) {
    super(message);
    this.type = type;
    this.status = status;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}
