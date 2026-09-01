

const express = require('express');
const router = express.Router();

const Question = require('../models/Question');
const Department = require('../models/Department');


// ============================================================
// ADD QUESTION
// ============================================================
router.post('/', async (req, res) => {

  try {

    const {
      departmentName,
      questionText,
      type = 'emoji-5',
      options = null
    } = req.body;


    if (
      !departmentName ||
      !questionText ||
      !questionText.trim()
    ) {

      return res.status(400).json({

        success: false,

        message:
          'Department and question are required'

      });

    }


    const department =
      await Department.findOne({

        where: {
          name: departmentName,
          isActive: true
        }

      });


    if (!department) {

      return res.status(404).json({

        success: false,

        message:
          'Department not found'

      });

    }


    const existing =
      await Question.findOne({

        where: {

          departmentId:
            department.id,

          questionText:
            questionText.trim(),

          isActive: true

        }

      });


    if (existing) {

      return res.status(400).json({

        success: false,

        message:
          'Question already exists in this department'

      });

    }


    const question =
      await Question.create({

        departmentId:
          department.id,

        questionText:
          questionText.trim(),

        type,

        options,

        isActive: true

      });


    res.status(201).json({

      success: true,

      message:
        'Question added successfully',

      data: question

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
// UPDATE QUESTION
// ============================================================
router.put('/:id', async (req, res) => {

  try {

    console.log('================================');
    console.log('UPDATE QUESTION API');
    console.log('Question ID:', req.params.id);
    console.log('Request Body:', req.body);
    console.log('================================');

    const { id } = req.params;

    const body = req.body || {};

    const {
      questionText,
      type,
      options
    } = body;


    if (!questionText || !questionText.trim()) {

      return res.status(400).json({
        success: false,
        message: 'Question text is required'
      });

    }


    const question =
      await Question.findByPk(id);


    if (!question) {

      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });

    }


    await question.update({

      questionText:
        questionText.trim(),

      type:
        type || question.type,

      options:
        type === 'select'
          ? (options || ['Yes', 'No', 'May be'])
          : null

    });


    res.json({

      success: true,

      message:
        'Question updated successfully',

      data: question

    });


  } catch (error) {

    console.error(
      'Update question error:',
      error
    );

    res.status(500).json({

      success: false,

      message: error.message

    });

  }

});


// ============================================================
// DELETE QUESTION - SOFT DELETE
// ============================================================
router.delete('/:id', async (req, res) => {

  try {

    const {
      id
    } = req.params;


    const question =
      await Question.findByPk(id);


    if (!question) {

      return res.status(404).json({

        success: false,

        message:
          'Question not found'

      });

    }


    await question.update({

      isActive: false

    });


    res.json({

      success: true,

      message:
        'Question deleted successfully'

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

