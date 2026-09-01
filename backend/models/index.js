const Department = require('./Department');
const Question = require('./Question');

Department.hasMany(Question, {
  foreignKey: 'departmentId',
  as: 'questions',
  onDelete: 'CASCADE',
  hooks: true
});

Question.belongsTo(Department, {
  foreignKey: 'departmentId',
  as: 'department'
});

module.exports = {
  Department,
  Question
};