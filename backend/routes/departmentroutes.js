
const express = require('express');
const router = express.Router();

const Department = require('../models/Department');
const Question = require('../models/Question');


// ============================================================
// GET ALL DEPARTMENTS
// ============================================================
router.get('/', async (req, res) => {

  try {

    const departments = await Department.findAll({

      where: {
        isActive: true
      },

      order: [
        ['name', 'ASC']
      ]

    });


    res.json({
      success: true,
      data: departments
    });


  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});


// ============================================================
// ADD DEPARTMENT
// ============================================================
router.post('/', async (req, res) => {

  try {

    const {
      name,
      description,
      icon
    } = req.body;


    if (!name || !name.trim()) {

      return res.status(400).json({
        success: false,
        message: 'Department name is required'
      });

    }


    const existing =
      await Department.findOne({
        where: {
          name: name.trim()
        }
      });


    if (existing) {

      if (!existing.isActive) {

        await existing.update({
          isActive: true,
          description: description?.trim() || '',
          icon: icon || 'bi-building-fill'
        });


        return res.status(201).json({
          success: true,
          message: 'Department restored successfully',
          data: existing
        });

      }


      return res.status(400).json({
        success: false,
        message: 'Department already exists'
      });

    }


    const department =
      await Department.create({

        name: name.trim(),

        description:
          description?.trim() || '',

        icon:
          icon || 'bi-building-fill',

        isActive: true

      });


    res.status(201).json({

      success: true,

      message: 'Department created successfully',

      data: department

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});


// ============================================================
// UPDATE DEPARTMENT
// ============================================================
router.put('/:id', async (req, res) => {

  try {

    const {
      id
    } = req.params;

    const {
      name,
      description,
      icon
    } = req.body;


    if (!name || !name.trim()) {

      return res.status(400).json({

        success: false,

        message: 'Department name is required'

      });

    }


    const department =
      await Department.findByPk(id);


    if (!department) {

      return res.status(404).json({

        success: false,

        message: 'Department not found'

      });

    }


    const existing =
      await Department.findOne({

        where: {
          name: name.trim()
        }

      });


    if (
      existing &&
      existing.id !== Number(id)
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Another department with this name already exists'

      });

    }


    await department.update({

      name: name.trim(),

      description:
        description?.trim() || '',

      icon:
        icon ||
        department.icon ||
        'bi-building-fill'

    });


    res.json({

      success: true,

      message:
        'Department updated successfully',

      data: department

    });


  } catch (error) {

    console.error(
      'Update department error:',
      error
    );


    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});


// ============================================================
// DELETE DEPARTMENT - SOFT DELETE
// ============================================================
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log('DELETE Department ID:', id);

    const department = await Department.findByPk(id);

    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    // Delete all questions belonging to this department
    await Question.destroy({
      where: {
        departmentId: id
      }
    });

    // Delete department permanently
    await Department.destroy({
      where: {
        id: id
      }
    });

    res.json({
      success: true,
      message: 'Department and its questions deleted successfully'
    });

  } catch (error) {
    console.error('Delete department error:', error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ============================================================
// GET QUESTIONS BY DEPARTMENT
// ============================================================
router.get('/:id/questions', async (req, res) => {

  try {

    const questions =
      await Question.findAll({

        where: {
          departmentId: req.params.id,
          isActive: true
        },

        order: [
          ['id', 'ASC']
        ]

      });


    res.json({

      success: true,

      data: questions

    });


  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});


module.exports = router;

