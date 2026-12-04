import {Task} from './task.model.js';
import {AppError} from '../../common/utils/AppError.js';
import {Category} from '../categories/category.model.js';
import {User} from '../users/user.model.js';
import { Op } from 'sequelize';


export const addTask=async (req,res)=>{
    const {title,description,status,priority, due_date,category_id,user_id}=req.body;
    const createTask=await Task.create({title,description,status,priority,due_date,category_id,user_id});
    res.status(201).json({message:"Task created successfully",task:createTask});

}
export const getAllTasks=async (req,res)=>{
    const page=Math.max(parseInt(req.query.page)||1,1);
    const limit=Math.max(parseInt(req.query.limit)||2,1);
    const offset=(page-1)*limit;

    const {rows,count}=await Task.findAndCountAll({limit,offset});
    res.status(200).json({
        data:rows,
        pagination:{
            totalTasks:count,
            currentPage:page,
            totalPages:Math.ceil(count/limit),
            limit

        }


    });
}
export const getTaskById=async (req,res)=>{
    const {id}=req.params;
    const task=await Task.findByPk(id);
    if(!task){
        throw new AppError('Task not found', 404);
    }
    res.status(200).json({message:"Task retrieved successfully",task});
} 
export const updateTask=async (req,res)=>{
    const {id}=req.params;
    const {title,description,status,priority,due_date,category_id,user_id}=req.body;
    const checkUser=await User.findByPk(user_id);
    if(!checkUser){
        throw new AppError('User not found', 404);
    }
    const checkCategory=await Category.findByPk(category_id);
    if(!checkCategory){
        throw new AppError('Category not found', 404);
    }
    
    const task=await Task.findByPk(id);
    if(!task){
        throw new AppError('Task not found', 404);
    }
    if(task.user_id != user_id){
        throw new AppError('You are not authorized to update this task', 409);
    }
    await task.update({title,description,status,priority,due_date});
    res.status(200).json({message:"Task updated successfully",task});
}
export const deleteTask=async (req,res)=>{
    const {id}=req.params;
    const {user_id,category_id}=req.body;
    const checkUser=await User.findByPk(user_id);
    if(!checkUser){
        throw new AppError('User not found', 404);
    }
    const checkCategory=await Category.findByPk(category_id);
    if(!checkCategory){
        throw new AppError('Category not found', 404);
    }
    const task=await Task.findByPk(id);
    if(!task){
        throw new AppError('Task not found', 404);
    }
    if(task.user_id != user_id){
        throw new AppError('You are not authorized to delete this task', 403);
    }
    await task.destroy();
    res.status(200).json({message:"Task deleted successfully",task});
}


export const taskStatistics=async (req,res)=>{
    let {status,priority,category_id}=req.query;
    const whereClause={};
    if(status){
        whereClause.status=status;
    }else if(priority){
        whereClause.priority=priority;
    }else if(category_id){
        whereClause.category_id=category_id;
    }
    const tasks=await Task.findAll({where:whereClause});
    res.status(200).json({message:"Task statistics retrieved successfully",tasks});

}


export const search=async (req,res)=>{
    let {search}=req.query;
    let condition={};
    if (search) {
        condition = {[Op.or]: [
                { 
                title: {
                        [Op.like]: `%${search}%` 
                    }
                }
            ]
        }
    }
    const tasks=await Task.findAll({where:condition});
    res.status(200).json(tasks);


};