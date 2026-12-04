import { DataTypes } from "sequelize";
import { sequelize } from "../../common/config/database.js";

export const Category = sequelize.define('Category', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
        }
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true
    },
    user_id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate: {
            notEmpty: true,
        }
    }
},{timestamps: true});