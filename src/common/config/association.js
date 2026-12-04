import { User } from '../../modules/users/user.model.js';
import { Category } from '../../modules/categories/category.model.js';  
import { Task } from '../../modules/tasks/task.model.js';
export function association() {
    User.hasMany(Task, { foreignKey: 'user_id' });
    Task.belongsTo(User, { foreignKey: 'user_id' });
    User.hasMany(Category, { foreignKey: 'user_id' });
    Category.belongsTo(User, { foreignKey: 'user_id' });
    Category.hasMany(Task, { foreignKey: 'category_id' });
    Task.belongsTo(Category, { foreignKey: 'category_id' });
}