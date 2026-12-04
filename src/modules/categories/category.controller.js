
import { Router } from "express";
import { asyncHandler } from "../../common/utils/asyncHandler.js";
import { createCategory,getAllCategories,getCategoryById,updateCategory,deleteCategory } from "./category.service.js";


const categoryRouter = Router();
categoryRouter.post('/categories', asyncHandler(createCategory)); 
categoryRouter.get('/categories', asyncHandler(getAllCategories)); 
categoryRouter.get('/categories/:id', asyncHandler(getCategoryById));
categoryRouter.patch('/categories/:id', asyncHandler(updateCategory));
categoryRouter.delete('/categories/:id', asyncHandler(deleteCategory));

export default categoryRouter;