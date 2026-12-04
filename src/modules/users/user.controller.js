import { Router } from "express";
import {asyncHandler} from "../../common/utils/asyncHandler.js";
import { getallUser, signupUser, getUserById, updateUser,deleteUser } from "./user.service.js";


export const userRouter = Router();
userRouter.get('/users',asyncHandler(getallUser));
userRouter.get('/users/:id', asyncHandler(getUserById));
userRouter.post('/signup', asyncHandler(signupUser));
userRouter.patch('/users/:id', asyncHandler(updateUser));
userRouter.delete('/users/:id', asyncHandler(deleteUser));
