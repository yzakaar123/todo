import { Category } from "./category.model.js";
import { AppError } from "../../common/utils/AppError.js";
import { User } from "../users/user.model.js";

export const createCategory = async (req, res) => {
    const { name, description, user_id } = req.body;
    const category = await Category.create({ name, description, user_id });
    res.status(201).json({
        message: "Category created successfully",
        category
    });
}
export const getAllCategories = async (req, res) => {
    const categories = await Category.findAll();
    res.status(200).json(categories);
}
export const getCategoryById = async (req, res) => {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) {
        throw new AppError('Category not found', 404);
    }
    res.status(200).json(category);
}

export const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name, description, user_id } = req.body;
    const checkUser =await User.findByPk(user_id);
    if(!checkUser){
        throw new AppError('User not found', 404);
    }
    const category = await Category.findByPk(id);
    if (!category) {
        throw new AppError('Category not found', 404);
    }
    if(category.user_id != user_id){
        throw new AppError('You are not authorized to update this category', 403);
    }
    await category.update({ name, description, user_id });
    res.status(200).json({ message: "Category updated successfully" });
}
export const deleteCategory = async (req, res) => {
    const { id } = req.params;
    const { user_id } = req.body;
    const checkUser =await User.findByPk(user_id);
    if(!checkUser){
        throw new AppError('User not found', 404);
    }
    const category = await Category.findByPk(id);
    if (!category) {
        throw new AppError('Category not found', 404);
    }
    if(category.user_id != user_id){
        throw new AppError('You are not authorized to delete this category', 403);
    }
    await category.destroy();
    res.status(200).json({ message: "Category deleted successfully" });
}