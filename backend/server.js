const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const Feedback = require('./models/Feedback'); // IMPORTANT
const adminRoutes = require('./routes/adminroutes');
const Department = require('./models/Department');
const Question = require('./models/Question');
const feedbackRoutes = require('./routes/feedbackroutes');

const departmentRoutes = require('./routes/departmentroutes');
const questionRoutes = require('./routes/questionroutes');
const seedDatabase = require('./seed');
// Model relationships
Department.hasMany(Question, {
  foreignKey: 'departmentId',
  onDelete: 'CASCADE'
});

Question.belongsTo(Department, {
  foreignKey: 'departmentId'
});
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/questions', questionRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send('HV Desai Feedback API Running');
});

const PORT = process.env.PORT || 5000;
console.log('Connected DB:', sequelize.config.database);
sequelize.sync()
  .then(async () => {
    console.log('Database & tables synced successfully');
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database sync failed:', err.message);
  });