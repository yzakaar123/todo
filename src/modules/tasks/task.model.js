import { DataTypes } from 'sequelize';
import { sequelize } from '../../common/config/database.js';

export const statusEnum = {
    pending: 'pending',
    in_progress: 'in_progress',
    completed: 'completed'
};

export const priorityEnum = {
    low: 'low',
    medium: 'medium',
    high: 'high'
};

export const Task = sequelize.define('Task', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    status:{
        type: DataTypes.ENUM(Object.values(statusEnum)),
        allowNull: false,
        defaultValue: statusEnum.pending,
    },
    priority:{
        type:DataTypes.ENUM(Object.values(priorityEnum)),
        allowNull:false,
        defaultValue: priorityEnum.low,
    },
    due_date:{
        type:DataTypes.DATE,
        allowNull:true,
    },
    category_id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate: {
            notEmpty: true,
        }
    },
    user_id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate: {
            notEmpty: true,
        }
    },
}, { timestamps: true });