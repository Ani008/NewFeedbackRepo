const express = require('express');
const path = require('path');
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

app.get('/health', (req, res) => res.json({ ok: true }));

// Serve the built React app (copied into backend/public)
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// SPA fallback (Express 5 safe - no '*' route)
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
  res.sendFile(path.join(publicDir, 'index.html'));
});

const PORT = process.env.PORT || 5000;

// Listen first so the platform sees the app as up; DB sync runs after.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

console.log('Connecting DB:', process.env.DB_NAME, '@', process.env.DB_HOST);
sequelize.sync()
  .then(async () => {
    console.log('Database & tables synced successfully');
    await seedDatabase();
  })
  .catch((err) => {
    console.error('Database sync failed:', err.message);
  });