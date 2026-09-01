
const express = require('express');
const router = express.Router();

const Question = require('../models/Question');
const Feedback = require('../models/Feedback');
const Department = require('../models/Department');

const { fn, col, Op } = require('sequelize');


// ============================================================
// GET DASHBOARD
// ============================================================
router.get('/dashboard', async (req, res) => {
  try {

    const totalSubmissions = await Feedback.count();

    const activeDepartments = await Department.count({
      where: {
        isActive: true
      }
    });

    const positiveResponses = await Feedback.count({
      where: {
        category: 'Positive'
      }
    });

    const avgRatingResult = await Feedback.findOne({
      attributes: [
        [fn('AVG', col('rating')), 'avgRating']
      ],
      raw: true
    });

    const averageRating = Number(
      avgRatingResult?.avgRating || 0
    ).toFixed(1);

    res.json({
      success: true,
      data: {
        totalSubmissions,
        activeDepartments,
        positiveResponses,
        averageRating
      }
    });

  } catch (error) {

    console.error('Dashboard API error:', error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ============================================================
// GET ALL DEPARTMENTS + QUESTIONS
// ============================================================
router.get('/departments/full', async (req, res) => {

  try {

    const departments = await Department.findAll({

      where: {
        isActive: true
      },

      include: [
        {
          model: Question,
          as: 'Questions',

          where: {
            isActive: true
          },

          required: false
        }
      ],

      order: [
        ['name', 'ASC']
      ]
    });


    const hospitalConfig = {};


    departments.forEach(dept => {

      hospitalConfig[dept.name] = {

        id: dept.id,

        icon: dept.icon || 'bi-building-fill',

        desc: dept.description || '',

        questions: (dept.Questions || []).map(q => ({
          id: q.id,
          text: q.questionText,
          type: q.type,
          options: q.options
        }))

      };

    });

    res.json({
      success: true,
      data: hospitalConfig
    });


  } catch (error) {

    console.error('Departments API error:', error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// ============================================================
// GET ALL DEPARTMENTS FOR ADMIN
// ============================================================
router.get('/departments', async (req, res) => {

  try {

    const departments = await Department.findAll({

      include: [
        {
          model: Question,
          as: 'Questions',

          where: {
            isActive: true
          },

          required: false,

          attributes: [
            'id',
            'questionText',
            'departmentId',
            'type',
            'options',
            'isActive'
          ]
        }
      ],

      order: [
        ['name', 'ASC'],
        [{ model: Question, as: 'Questions' }, 'id', 'ASC']
      ]

    });


    res.json({
      success: true,
      data: departments
    });


  } catch (error) {

    console.error('Get departments API error:', error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// ============================================================
// ADD QUESTION
// ============================================================
router.post('/questions', async (req, res) => {

  try {

    const {
      departmentId,
      questionText,
      type = 'emoji-5',
      options = null
    } = req.body;


    if (!departmentId) {

      return res.status(400).json({
        success: false,
        message: 'Department is required'
      });

    }


    if (!questionText || !questionText.trim()) {

      return res.status(400).json({
        success: false,
        message: 'Question text is required'
      });

    }


    const department =
      await Department.findByPk(departmentId);


    if (!department) {

      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });

    }


    const question = await Question.create({

      departmentId,

      questionText: questionText.trim(),

      type,

      options,

      isActive: true

    });


    res.status(201).json({

      success: true,

      message: 'Question added successfully',

      data: question

    });


  } catch (error) {

    console.error('Add Question API error:', error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});


// ============================================================
// GET FEEDBACKS
// ============================================================
router.get('/feedbacks', async (req, res) => {

  try {

    const {
      fromDate,
      toDate,
      department,
      sentiment,
      sort = 'newest'
    } = req.query;


    const where = {};


    if (fromDate || toDate) {

      where.createdAt = {};

      if (fromDate) {
        where.createdAt[Op.gte] =
          new Date(fromDate + 'T00:00:00');
      }

      if (toDate) {
        where.createdAt[Op.lte] =
          new Date(toDate + 'T23:59:59');
      }

    }


    if (
      department &&
      department !== 'ALL'
    ) {

      where.feedbackType = department;

    }


    if (
      sentiment &&
      sentiment !== 'ALL'
    ) {

      where.category = sentiment;

    }


    let order = [
      ['createdAt', 'DESC']
    ];


    if (sort === 'oldest') {
      order = [['createdAt', 'ASC']];
    }

    if (sort === 'highest') {
      order = [['rating', 'DESC']];
    }

    if (sort === 'lowest') {
      order = [['rating', 'ASC']];
    }


    const feedbacks =
      await Feedback.findAll({
        where,
        order
      });


    res.json({

      success: true,

      count: feedbacks.length,

      data: feedbacks

    });


  } catch (error) {

    console.error('Feedback API error:', error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});



module.exports = router;

