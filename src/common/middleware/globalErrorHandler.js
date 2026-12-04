import { ForeignKeyConstraintError, UniqueConstraintError ,ValidationError, DatabaseError} from "sequelize";
import { AppError } from "../utils/AppError.js";

export function globalErrorHandler(err, req, res, next) {
  let statusCode;
  let message;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }else if(err instanceof UniqueConstraintError){
    statusCode = 400;
    message = 'Unique constraint violation';
  }else if(err instanceof ForeignKeyConstraintError){
    statusCode = 409;
    message = 'Foreign key constraint violation';
  }else if(err instanceof ValidationError){
    statusCode = 400;
    message = err.errors?.map(e => e.message).join(', ')|| 'Validation error';
  }else if(err instanceof DatabaseError) {
    statusCode = 500;
    message = 'Database error';
  }
console.error(err);
  res.status(statusCode || 500).json({
    success: false,
    message: message || 'Internal Server Error'
  });
}