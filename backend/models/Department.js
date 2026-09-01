const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Department = sequelize.define(
  'Department',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },

    icon: {
      type: DataTypes.STRING(100),
      allowNull: true,
      defaultValue: 'bi-building-fill'
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  },
  {
    tableName: 'Departments',
    timestamps: true
  }
);

module.exports = Department;