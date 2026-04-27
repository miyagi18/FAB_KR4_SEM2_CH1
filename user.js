const { DataTypes } = require('sequelize');
const { sequelize } = require('./database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    first_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: { msg: 'Имя обязательно' },
            len: { args: [2, 100], msg: 'Имя должно быть от 2 до 100 символов' }
        }
    },
    last_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: { msg: 'Фамилия обязательна' },
            len: { args: [2, 100], msg: 'Фамилия должна быть от 2 до 100 символов' }
        }
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: { msg: 'Возраст должен быть числом' },
            min: { args: [0], msg: 'Возраст не может быть отрицательным' },
            max: { args: [150], msg: 'Возраст не может быть больше 150' }
        }
    },
    created_at: {
        type: DataTypes.BIGINT,
        defaultValue: () => Math.floor(Date.now() / 1000),
        allowNull: false
    },
    updated_at: {
        type: DataTypes.BIGINT,
        defaultValue: () => Math.floor(Date.now() / 1000),
        allowNull: false
    }
}, {
    tableName: 'users',
    timestamps: false, 
    underscored: true  
});

User.beforeUpdate(async (user) => {
    user.updated_at = Math.floor(Date.now() / 1000);
});

module.exports = User;