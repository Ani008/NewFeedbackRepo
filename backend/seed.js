const sequelize = require('./config/db');
const Department = require('./models/Department');
const Question = require('./models/Question');
const Feedback = require('./models/Feedback');

// Establish associations
Department.hasMany(Question, { foreignKey: 'departmentId', onDelete: 'CASCADE' });
Question.belongsTo(Department, { foreignKey: 'departmentId' });

const seedDatabase = async () => {
  try {
    await sequelize.sync();

    const deptCount = await Department.count();
    if (deptCount > 0) {
      console.log('Database already contains departments. Skipping initial seed.');
      return;
    }

    console.log('Seeding initial departments and questions...');

    // 1. OPD Department
    const opd = await Department.create({
      name: 'OPD',
      description: 'Outpatient Department (Consultations, regular eye checkups)',
      icon: 'bi-person-walking',
      isActive: true
    });

    await Question.bulkCreate([
      { departmentId: opd.id, questionText: 'Registration Process', type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: "Optometrist's Consultation", type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: "Doctor's Consultation", type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: 'Support Staff Care', type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: 'Premises Cleanliness', type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: 'Waiting Time', type: 'emoji-5', isActive: true },
      { departmentId: opd.id, questionText: 'Call Center Experience', type: 'emoji-5-na', isActive: true }
    ]);

    // 2. IPD Department
    const ipd = await Department.create({
      name: 'IPD',
      description: 'Inpatient Department (Admissions, surgeries, overnight stays)',
      icon: 'bi-hospital',
      isActive: true
    });

    await Question.bulkCreate([
      { departmentId: ipd.id, questionText: 'Admission Process', type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: 'Nursing Care', type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: 'Billing/Insurance', type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: "Doctor's Care", type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: 'Room Cleanliness', type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: 'Food & Diet', type: 'emoji-5', isActive: true },
      { departmentId: ipd.id, questionText: 'Discharge Process', type: 'emoji-5', isActive: true }
    ]);

    // 3. Optical Department
    const optical = await Department.create({
      name: 'Optical Department',
      description: 'Optical Department (Spectacles, frames, lenses, and eye-wear fitting)',
      icon: 'bi-glasses',
      isActive: true
    });

    await Question.bulkCreate([
      {
        departmentId: optical.id,
        questionText: 'Did you purchase the glasses?',
        type: 'select',
        options: ['Yes', 'No', 'May be'],
        isActive: true
      },
      {
        departmentId: optical.id,
        questionText: 'How did you like the frame collection?',
        type: 'emoji-3',
        isActive: true
      }
    ]);

    // 4. Sample Feedback Entries
    const feedbackCount = await Feedback.count();
    if (feedbackCount === 0) {
      console.log('Seeding sample feedback entries...');
      await Feedback.bulkCreate([
        {
          feedbackType: 'OPD',
          patientName: 'Ramesh Sharma',
          mobile: '9876543210',
          age: 58,
          gender: 'Male',
          rating: 5,
          category: 'Positive',
          questionAnswers: {
            'Registration Process': 'Good',
            'Waiting Time': 'Good',
            "Doctor's Consultation": 'Excellent',
            'Support Staff Care': 'Excellent',
            'Premises Cleanliness': 'Good'
          },
          feedbackText: 'Doctor was extremely thorough during my cataract consultation. Highly satisfied with the guidance.',
          recommendScore: 10
        },
        {
          feedbackType: 'IPD',
          patientName: 'Sunita Patil',
          mobile: '9123456789',
          age: 64,
          gender: 'Female',
          rating: 4,
          category: 'Positive',
          questionAnswers: {
            'Admission Process': 'Good',
            'Nursing Care': 'Excellent',
            "Doctor's Care": 'Excellent',
            'Room Cleanliness': 'Good',
            'Food & Diet': 'Good',
            'Discharge Process': 'Good'
          },
          feedbackText: 'Excellent care during ward stay. Discharge process was simple.',
          recommendScore: 8
        },
        {
          feedbackType: 'OPD',
          patientName: 'Anonymous',
          mobile: '',
          age: 32,
          gender: 'Male',
          rating: 3,
          category: 'Neutral',
          questionAnswers: {
            'Registration Process': 'Average',
            'Waiting Time': 'Poor',
            "Doctor's Consultation": 'Good',
            'Support Staff Care': 'Average',
            'Premises Cleanliness': 'Good'
          },
          feedbackText: 'The consultation was good, but the waiting time in the afternoon OPD counter was a bit long.',
          recommendScore: 6
        }
      ]);
    }

    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Seeding error:', error);
  }
};

if (require.main === module) {
  seedDatabase().then(() => process.exit());
} else {
  module.exports = seedDatabase;
}
