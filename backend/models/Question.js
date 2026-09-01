const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Question = sequelize.define(
  'Question',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    departmentId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    questionText: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    type: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'emoji-5'
    },

    options: {
      type: DataTypes.JSON,
      allowNull: true
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  },
  {
    tableName: 'Questions',
    timestamps: true
  }
);

module.exports = Question;