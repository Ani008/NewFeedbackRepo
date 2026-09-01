const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Feedback = sequelize.define('Feedback', {
  feedbackType: {
    type: DataTypes.STRING,
    allowNull: false
  },
  patientName: {
    type: DataTypes.STRING
  },
  mobile: {
    type: DataTypes.STRING
  },
  age: {
    type: DataTypes.INTEGER
  },
  gender: {
    type: DataTypes.STRING
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING
  },
  questionAnswers: {
    type: DataTypes.JSON
  },
  feedbackText: {
    type: DataTypes.TEXT
  },
  recommendScore: {
    type: DataTypes.INTEGER,
    allowNull: true
},
}, {
  tableName: 'Feedbacks',
  timestamps: true
});

module.exports = Feedback;