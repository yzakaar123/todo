import { User } from "./user.model.js";
import { AppError } from "../../common/utils/AppError.js";

export const getallUser = async (req,res) => {
        const page=Math.max(parseInt(req.query.page)||1,1);
        const limit=Math.max(parseInt(req.query.limit)||2,1);
        const offset=(page-1)*limit;
        const {rows,count} = await User.findAndCountAll({count,offset});
        res.status(200).json({
            data:rows,
            
        });

}
export const getUserById = async (req,res) => {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    res.status(200).json(user);
};

export const signupUser = async (req,res) => {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json(user);
}

export const updateUser = async (req,res) => {
    const { id } = req.params;
    const { name, password } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    await user.update({ name, password });
    res.status(200).json({ message: "User updated successfully" });
};
export const deleteUser = async (req,res) => {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
        throw new AppError('User not found', 404);
    }
    await user.destroy();
    res.status(200).json({ message: "User deleted successfully" });
};