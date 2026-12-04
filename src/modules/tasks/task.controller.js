import { Router } from "express";
import { asyncHandler } from "../../common/utils/asyncHandler.js";
import * as task from "./task.service.js";

export const taskRouter = Router();
taskRouter.post('/tasks', asyncHandler(task.addTask));
taskRouter.get('/tasks', asyncHandler(task.getAllTasks));
taskRouter.get('/tasks/:id', asyncHandler(task.getTaskById));
taskRouter.patch('/tasks/:id', asyncHandler(task.updateTask));
taskRouter.delete('/tasks/:id', asyncHandler(task.deleteTask));
taskRouter.get('/taskStatistics', asyncHandler(task.taskStatistics));
taskRouter.get('/search', asyncHandler(task.search));